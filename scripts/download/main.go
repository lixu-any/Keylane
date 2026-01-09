package main

import (
	"crypto/tls"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
)

const (
	baseURL     = "http://www.key-lane.com/"
	outputDir   = "downloaded"
	maxWorkers  = 5
	httpTimeout = 30 * time.Second
)

var (
	// 已访问的URL，使用 sync.Map 避免竞态条件
	visited sync.Map

	// HTTP客户端
	client *http.Client

	// 图片扩展名
	imageExts = []string{".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp", ".ico", ".bmp"}
)

type Resource struct {
	URL     string
	Type    string // "image", "text", "page"
	Referer string
}

func main() {
	fmt.Println("========================================")
	fmt.Println("网站资源下载器")
	fmt.Println("目标网站:", baseURL)
	fmt.Println("========================================")

	// 创建HTTP客户端
	transport := &http.Transport{
		TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
	}
	client = &http.Client{
		Timeout:   httpTimeout,
		Transport: transport,
	}

	// 创建输出目录
	dirs := []string{
		filepath.Join(outputDir, "images"),
		filepath.Join(outputDir, "css"),
		filepath.Join(outputDir, "js"),
		filepath.Join(outputDir, "pages"),
	}
	for _, dir := range dirs {
		if err := os.MkdirAll(dir, 0755); err != nil {
			fmt.Printf("创建目录失败 %s: %v\n", dir, err)
			return
		}
	}

	// 资源队列
	resources := make(chan Resource, 1000)
	var wg sync.WaitGroup

	// 启动工作协程
	for i := 0; i < maxWorkers; i++ {
		wg.Add(1)
		go worker(resources, &wg)
	}

	// 页面爬取等待组
	var pageWg sync.WaitGroup

	// 开始爬取首页
	fmt.Println("\n开始爬取首页...")
	pageWg.Add(1)
	go crawlPage(baseURL, resources, &pageWg)

	// 等待页面爬取完成
	pageWg.Wait()

	// 关闭资源通道，等待下载完成
	close(resources)
	wg.Wait()

	fmt.Println("\n========================================")
	fmt.Println("下载完成！")
	fmt.Printf("资源保存在: %s/\n", outputDir)
	fmt.Println("========================================")
}

func worker(resources <-chan Resource, wg *sync.WaitGroup) {
	defer wg.Done()
	for res := range resources {
		downloadResource(res)
	}
}

func crawlPage(pageURL string, resources chan<- Resource, pageWg *sync.WaitGroup) {
	defer pageWg.Done()

	// 检查是否已访问
	if _, loaded := visited.LoadOrStore(pageURL, true); loaded {
		return
	}

	fmt.Printf("正在分析页面: %s\n", pageURL)

	// 获取页面内容
	body, err := fetchURL(pageURL)
	if err != nil {
		fmt.Printf("获取页面失败 %s: %v\n", pageURL, err)
		return
	}

	// 保存HTML页面
	savePage(pageURL, body)

	// 解析并提取资源
	baseURLParsed, _ := url.Parse(pageURL)

	// 提取图片 (img src, background-image等)
	imgPatterns := []string{
		`<img[^>]+src=["']([^"']+)["']`,
		`background-image:\s*url\(["']?([^"')]+)["']?\)`,
		`<link[^>]+href=["']([^"']+\.(ico|png|jpg|jpeg|gif|svg))["']`,
	}
	for _, pattern := range imgPatterns {
		re := regexp.MustCompile(pattern)
		matches := re.FindAllStringSubmatch(body, -1)
		for _, match := range matches {
			if len(match) > 1 {
				imgURL := resolveURL(baseURLParsed, match[1])
				if imgURL != "" && isImage(imgURL) {
					resources <- Resource{URL: imgURL, Type: "image", Referer: pageURL}
				}
			}
		}
	}

	// 提取CSS文件
	cssPattern := regexp.MustCompile(`<link[^>]+href=["']([^"']+\.css[^"']*)["']`)
	cssMatches := cssPattern.FindAllStringSubmatch(body, -1)
	for _, match := range cssMatches {
		if len(match) > 1 {
			cssURL := resolveURL(baseURLParsed, match[1])
			if cssURL != "" {
				resources <- Resource{URL: cssURL, Type: "css", Referer: pageURL}
				// 爬取CSS文件中的资源
				go crawlCSS(cssURL, resources)
			}
		}
	}

	// 提取JS文件
	jsPattern := regexp.MustCompile(`<script[^>]+src=["']([^"']+\.js[^"']*)["']`)
	jsMatches := jsPattern.FindAllStringSubmatch(body, -1)
	for _, match := range jsMatches {
		if len(match) > 1 {
			jsURL := resolveURL(baseURLParsed, match[1])
			if jsURL != "" {
				resources <- Resource{URL: jsURL, Type: "js", Referer: pageURL}
			}
		}
	}

	// 提取内部链接并递归爬取
	linkPattern := regexp.MustCompile(`<a[^>]+href=["']([^"'#]+)["']`)
	linkMatches := linkPattern.FindAllStringSubmatch(body, -1)
	for _, match := range linkMatches {
		if len(match) > 1 {
			linkURL := resolveURL(baseURLParsed, match[1])
			if linkURL != "" && isSameDomain(linkURL, baseURL) {
				// 检查是否已访问（使用 Load 只检查不存储）
				if _, exists := visited.Load(linkURL); !exists {
					pageWg.Add(1)
					go crawlPage(linkURL, resources, pageWg)
				}
			}
		}
	}
}

func crawlCSS(cssURL string, resources chan<- Resource) {
	// 检查是否已访问
	if _, loaded := visited.LoadOrStore("css:"+cssURL, true); loaded {
		return
	}

	body, err := fetchURL(cssURL)
	if err != nil {
		return
	}

	// 保存CSS文件
	saveCSS(cssURL, body)

	// 提取CSS中的URL
	baseURLParsed, _ := url.Parse(cssURL)
	urlPattern := regexp.MustCompile(`url\(["']?([^"')]+)["']?\)`)
	matches := urlPattern.FindAllStringSubmatch(body, -1)
	for _, match := range matches {
		if len(match) > 1 {
			resURL := resolveURL(baseURLParsed, match[1])
			if resURL != "" && !strings.HasPrefix(match[1], "data:") {
				if isImage(resURL) {
					resources <- Resource{URL: resURL, Type: "image", Referer: cssURL}
				}
			}
		}
	}
}

func fetchURL(targetURL string) (string, error) {
	req, err := http.NewRequest("GET", targetURL, nil)
	if err != nil {
		return "", err
	}

	req.Header.Set("User-Agent", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
	req.Header.Set("Accept", "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8")
	req.Header.Set("Accept-Language", "zh-CN,zh;q=0.9,en;q=0.8")

	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", err
	}

	return string(body), nil
}

func downloadResource(res Resource) {
	// 检查是否已下载
	key := "download:" + res.URL
	if _, loaded := visited.LoadOrStore(key, true); loaded {
		return
	}

	req, err := http.NewRequest("GET", res.URL, nil)
	if err != nil {
		fmt.Printf("创建请求失败 %s: %v\n", res.URL, err)
		return
	}

	req.Header.Set("User-Agent", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
	if res.Referer != "" {
		req.Header.Set("Referer", res.Referer)
	}

	resp, err := client.Do(req)
	if err != nil {
		fmt.Printf("下载失败 %s: %v\n", res.URL, err)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		fmt.Printf("下载失败 %s: HTTP %d\n", res.URL, resp.StatusCode)
		return
	}

	// 确定保存路径
	filename := getFilename(res.URL)
	var savePath string
	switch res.Type {
	case "image":
		savePath = filepath.Join(outputDir, "images", filename)
	case "css":
		savePath = filepath.Join(outputDir, "css", filename)
	case "js":
		savePath = filepath.Join(outputDir, "js", filename)
	default:
		savePath = filepath.Join(outputDir, filename)
	}

	// 创建文件
	file, err := os.Create(savePath)
	if err != nil {
		fmt.Printf("创建文件失败 %s: %v\n", savePath, err)
		return
	}
	defer file.Close()

	// 写入内容
	written, err := io.Copy(file, resp.Body)
	if err != nil {
		fmt.Printf("写入文件失败 %s: %v\n", savePath, err)
		return
	}

	fmt.Printf("✓ 已下载 [%s]: %s (%d bytes)\n", res.Type, filename, written)
}

func savePage(pageURL, content string) {
	filename := "index.html"
	parsedURL, err := url.Parse(pageURL)
	if err == nil {
		path := strings.Trim(parsedURL.Path, "/")
		query := parsedURL.RawQuery

		if query != "" {
			// 处理带查询参数的URL，如 ?about_1/ 或 ?list_4/271.html
			// 清理查询参数中的特殊字符
			cleanQuery := strings.ReplaceAll(query, "/", "_")
			cleanQuery = strings.ReplaceAll(cleanQuery, "?", "_")
			cleanQuery = strings.ReplaceAll(cleanQuery, "&", "_")
			cleanQuery = strings.ReplaceAll(cleanQuery, "=", "_")
			filename = cleanQuery
			if !strings.HasSuffix(filename, ".html") && !strings.HasSuffix(filename, ".htm") {
				filename += ".html"
			}
		} else if path != "" && path != "/" {
			// 处理普通路径
			filename = strings.ReplaceAll(path, "/", "_")
			if !strings.HasSuffix(filename, ".html") && !strings.HasSuffix(filename, ".htm") {
				filename += ".html"
			}
		}
	}

	savePath := filepath.Join(outputDir, "pages", filename)
	if err := os.WriteFile(savePath, []byte(content), 0644); err != nil {
		fmt.Printf("保存页面失败 %s: %v\n", savePath, err)
		return
	}
	fmt.Printf("✓ 已保存页面: %s\n", filename)
}

func saveCSS(cssURL, content string) {
	filename := getFilename(cssURL)
	savePath := filepath.Join(outputDir, "css", filename)
	if err := os.WriteFile(savePath, []byte(content), 0644); err != nil {
		fmt.Printf("保存CSS失败 %s: %v\n", savePath, err)
		return
	}
	fmt.Printf("✓ 已保存CSS: %s\n", filename)
}

func resolveURL(base *url.URL, ref string) string {
	if ref == "" {
		return ""
	}

	// 跳过data URLs和javascript
	if strings.HasPrefix(ref, "data:") || strings.HasPrefix(ref, "javascript:") {
		return ""
	}

	refURL, err := url.Parse(ref)
	if err != nil {
		return ""
	}

	resolved := base.ResolveReference(refURL)
	return resolved.String()
}

func getFilename(rawURL string) string {
	parsedURL, err := url.Parse(rawURL)
	if err != nil {
		return "unknown"
	}

	path := parsedURL.Path
	if path == "" || path == "/" {
		return "index.html"
	}

	// 获取文件名
	filename := filepath.Base(path)

	// 移除查询参数
	if idx := strings.Index(filename, "?"); idx != -1 {
		filename = filename[:idx]
	}

	// 确保文件名有效
	if filename == "" || filename == "." {
		filename = "file_" + fmt.Sprintf("%d", time.Now().UnixNano())
	}

	return filename
}

func isImage(rawURL string) bool {
	parsedURL, err := url.Parse(rawURL)
	if err != nil {
		return false
	}

	path := strings.ToLower(parsedURL.Path)
	for _, ext := range imageExts {
		if strings.HasSuffix(path, ext) {
			return true
		}
	}
	return false
}

func isSameDomain(targetURL, baseURL string) bool {
	target, err := url.Parse(targetURL)
	if err != nil {
		return false
	}

	base, err := url.Parse(baseURL)
	if err != nil {
		return false
	}

	return target.Host == base.Host
}
