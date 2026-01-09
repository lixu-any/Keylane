/**
 * News Detail Page - Dynamic Content Loading
 */

// News articles data
const newsArticles = {
  1: {
    title: "Global Container Fleet Growth Hits 15-Year High",
    date: "September 20, 2024",
    category: "Industry News",
    image: "../images/news-1.png",
    content: `
      <p class="lead">The global container ship fleet expanded at its fastest rate in 15 years during the first half of 2024, driven by strong demand and new vessel deliveries.</p>
      
      <p>According to the latest industry reports, the world's container fleet has grown by an impressive 8.5% year-over-year, marking the highest growth rate since 2009. This surge is primarily attributed to the robust recovery of global trade following pandemic-related disruptions and strategic fleet expansion by major shipping lines.</p>
      
      <h2>Key Factors Driving Growth</h2>
      
      <p>Several factors have contributed to this remarkable expansion:</p>
      
      <ul>
        <li><strong>Post-Pandemic Recovery:</strong> Global trade volumes have rebounded strongly, with particular strength in the Far East to Latin America routes.</li>
        <li><strong>New Vessel Deliveries:</strong> Major shipping lines have taken delivery of numerous new vessels ordered during the pandemic-era ordering boom.</li>
        <li><strong>Capacity Optimization:</strong> Carriers are deploying larger vessels to improve operational efficiency and reduce per-unit shipping costs.</li>
        <li><strong>Environmental Regulations:</strong> New IMO regulations are driving fleet renewal, with older, less efficient vessels being replaced by modern, eco-friendly ships.</li>
      </ul>
      
      <h2>Impact on Shipping Rates</h2>
      
      <p>The increase in fleet capacity has had a moderating effect on shipping rates in some trade lanes, though rates remain elevated compared to pre-pandemic levels. Industry analysts expect this trend to continue, with potential implications for freight forwarding companies and their clients.</p>
      
      <blockquote>
        "The significant fleet growth we're witnessing reflects the industry's confidence in sustained global trade growth. However, careful capacity management will be crucial to maintain rate stability." - Maritime Industry Analyst
      </blockquote>
      
      <h2>Outlook for Latin America Trade</h2>
      
      <p>For the China-Latin America trade lane, which is a key focus for Keylane Logistics, the increased capacity brings both opportunities and challenges. At Keylane Logistics, we continue to leverage our strategic partnerships with major shipping lines to ensure our clients have access to reliable capacity at competitive rates.</p>
    `,
    tags: ["Shipping", "Container Fleet", "Maritime Industry", "Global Trade"]
  },
  2: {
    title: "Shipping Lines Announce $2,000 GRI Increase",
    date: "September 20, 2024",
    category: "Rate Updates",
    image: "../images/news-2.png",
    content: `
      <p class="lead">Major shipping companies have announced a General Rate Increase (GRI) of $2,000 per container, effective next month, impacting Far East to Latin America routes.</p>
      
      <p>In a move that has significant implications for international shippers, leading container carriers including MSK, CMA CGM, and COSCO have announced substantial rate increases for the upcoming peak season.</p>
      
      <h2>Details of the Rate Increase</h2>
      
      <p>The GRI applies to the following:</p>
      
      <ul>
        <li><strong>20ft Container:</strong> Increase of $1,500 USD</li>
        <li><strong>40ft Container:</strong> Increase of $2,000 USD</li>
        <li><strong>40ft High Cube:</strong> Increase of $2,200 USD</li>
        <li><strong>Effective Date:</strong> October 1, 2024</li>
      </ul>
      
      <h2>Reasons Behind the Increase</h2>
      
      <p>Carriers cite several factors for the rate adjustment:</p>
      
      <ul>
        <li>Rising fuel costs and bunker surcharges</li>
        <li>Port congestion leading to schedule delays</li>
        <li>Increased demand during peak shipping season</li>
        <li>Equipment repositioning costs</li>
      </ul>
      
      <blockquote>
        "We anticipate the rate increase to remain in effect through Q4 2024, with potential adjustments based on market conditions." - Industry Source
      </blockquote>
      
      <h2>What This Means for Shippers</h2>
      
      <p>At Keylane Logistics, we recommend that clients plan their shipments early and consider longer-term contracts to mitigate rate volatility. Our team is available to discuss alternative routing options and cost optimization strategies.</p>
    `,
    tags: ["GRI", "Shipping Rates", "Freight Costs", "Container Shipping"]
  },
  3: {
    title: "Far East-Middle East Trade Surge Drives New Services",
    date: "September 20, 2024",
    category: "Trade Routes",
    image: "../images/news-3.png",
    content: `
      <p class="lead">The surge in Far East to Middle East trade is prompting shipping companies to launch new services and expand capacity on these routes.</p>
      
      <p>Trade volumes between the Far East and Middle East regions have seen unprecedented growth in 2024, driven by infrastructure development projects, increasing consumer demand, and strategic economic partnerships.</p>
      
      <h2>New Service Launches</h2>
      
      <p>Major carriers have responded with new service offerings:</p>
      
      <ul>
        <li><strong>MSC:</strong> Launched weekly direct service connecting Shanghai to Jebel Ali</li>
        <li><strong>CMA CGM:</strong> Added port calls in Oman and Bahrain to existing loops</li>
        <li><strong>COSCO:</strong> Increased vessel capacity on FEM (Far East-Middle East) service</li>
        <li><strong>Hapag-Lloyd:</strong> New feeder connections to secondary ports</li>
      </ul>
      
      <h2>Market Drivers</h2>
      
      <p>Several factors are fueling this growth:</p>
      
      <ul>
        <li>Middle East Vision 2030 infrastructure investments</li>
        <li>Growing e-commerce penetration in Gulf states</li>
        <li>Diversification of supply chains away from traditional routes</li>
        <li>Increasing demand for Chinese manufacturing goods</li>
      </ul>
      
      <h2>Implications for Logistics Providers</h2>
      
      <p>The expansion of services provides more options for shippers and potentially more competitive rates. However, it also requires logistics providers to maintain strong carrier relationships to secure space allocation during peak periods.</p>
      
      <blockquote>
        "The Middle East is emerging as a crucial transshipment hub, connecting Asia with Africa and Europe. We expect this trend to accelerate in the coming years." - Regional Trade Analyst
      </blockquote>
    `,
    tags: ["Middle East", "Trade Routes", "New Services", "Market Growth"]
  },
  4: {
    title: "Five Key Trends Shaping the Freight Industry",
    date: "September 18, 2024",
    category: "Industry Trends",
    image: "../images/news-1.png",
    content: `
      <p class="lead">From digitalization to sustainability, discover the top trends transforming the global freight forwarding landscape in 2024 and beyond.</p>
      
      <h2>1. Digital Transformation</h2>
      
      <p>The freight industry is rapidly embracing digital technologies. Real-time tracking, automated documentation, and AI-powered route optimization are becoming standard offerings from leading logistics providers.</p>
      
      <h2>2. Sustainability Focus</h2>
      
      <p>Environmental concerns are driving significant changes:</p>
      <ul>
        <li>Carbon footprint tracking and reporting</li>
        <li>Investment in alternative fuels (LNG, methanol, ammonia)</li>
        <li>Slow steaming practices to reduce emissions</li>
        <li>Green corridor initiatives between major ports</li>
      </ul>
      
      <h2>3. Supply Chain Resilience</h2>
      
      <p>Post-pandemic, companies are prioritizing resilience over pure cost optimization. This includes diversifying supplier bases, nearshoring production, and building strategic inventory buffers.</p>
      
      <h2>4. E-Commerce Integration</h2>
      
      <p>The continued growth of cross-border e-commerce is reshaping logistics requirements, with greater demand for last-mile delivery solutions and fulfillment services.</p>
      
      <h2>5. Talent and Labor Changes</h2>
      
      <p>The industry faces challenges in attracting and retaining skilled workers, driving investment in automation and training programs.</p>
      
      <blockquote>
        "Companies that successfully navigate these trends will be well-positioned for growth in the evolving global trade landscape." - Logistics Industry Expert
      </blockquote>
    `,
    tags: ["Industry Trends", "Digitalization", "Sustainability", "E-Commerce"]
  },
  5: {
    title: "E-Commerce Logistics: Opportunities in Latin America",
    date: "September 15, 2024",
    category: "E-Commerce",
    image: "../images/news-2.png",
    content: `
      <p class="lead">Cross-border e-commerce continues to grow rapidly, creating new opportunities for logistics providers in the Latin American market.</p>
      
      <p>The Latin American e-commerce market is projected to reach $160 billion by 2025, with significant growth in cross-border purchases from China. This presents both opportunities and challenges for logistics providers.</p>
      
      <h2>Market Highlights</h2>
      
      <ul>
        <li><strong>Brazil:</strong> Largest e-commerce market in the region</li>
        <li><strong>Mexico:</strong> Fastest-growing market with 35% YoY growth</li>
        <li><strong>Colombia:</strong> Emerging market with improving infrastructure</li>
        <li><strong>Chile:</strong> Highest e-commerce penetration rate</li>
      </ul>
      
      <h2>Key Success Factors</h2>
      
      <p>Success in Latin American e-commerce logistics requires:</p>
      
      <ul>
        <li>Efficient customs clearance processes</li>
        <li>Reliable last-mile delivery networks</li>
        <li>Flexible fulfillment options including FBA</li>
        <li>Real-time tracking and customer communication</li>
      </ul>
      
      <h2>Keylane's E-Commerce Solutions</h2>
      
      <p>At Keylane Logistics, we offer comprehensive e-commerce logistics solutions including direct shipping to Amazon FBA warehouses, consolidated shipments, and door-to-door delivery services throughout Latin America.</p>
    `,
    tags: ["E-Commerce", "Latin America", "FBA", "Cross-Border"]
  },
  6: {
    title: "Sustainable Shipping: The Road to Net Zero",
    date: "September 10, 2024",
    category: "Sustainability",
    image: "../images/news-3.png",
    content: `
      <p class="lead">How the shipping industry is working towards carbon neutrality through innovative technologies and alternative fuels.</p>
      
      <p>The International Maritime Organization (IMO) has set ambitious targets for reducing greenhouse gas emissions from shipping, with the goal of achieving net-zero emissions by 2050. The industry is responding with significant investments in new technologies and fuels.</p>
      
      <h2>Alternative Fuels</h2>
      
      <p>Several alternative fuels are being explored:</p>
      
      <ul>
        <li><strong>LNG:</strong> Currently the most widely adopted alternative, reducing CO2 by 25%</li>
        <li><strong>Methanol:</strong> Gaining traction with new vessel orders from major lines</li>
        <li><strong>Ammonia:</strong> Zero-carbon fuel for future vessels</li>
        <li><strong>Hydrogen:</strong> Long-term solution with significant infrastructure needs</li>
      </ul>
      
      <h2>Operational Measures</h2>
      
      <p>Beyond fuels, carriers are implementing operational changes:</p>
      
      <ul>
        <li>Slow steaming to reduce fuel consumption</li>
        <li>Hull optimization and air lubrication systems</li>
        <li>Route optimization using AI and weather data</li>
        <li>Port efficiency improvements to reduce idle time</li>
      </ul>
      
      <h2>What This Means for Shippers</h2>
      
      <p>Shippers can expect increased focus on carbon reporting and potential green premiums for low-emission transport options. At Keylane Logistics, we're committed to helping our clients achieve their sustainability goals while maintaining cost-effective shipping solutions.</p>
      
      <blockquote>
        "Sustainability is no longer optional—it's a business imperative. The shipping industry is taking meaningful steps toward a greener future." - Environmental Affairs Director
      </blockquote>
    `,
    tags: ["Sustainability", "Net Zero", "Green Shipping", "Alternative Fuels"]
  }
};

// Load article content based on URL parameter
function loadArticle() {
  const urlParams = new URLSearchParams(window.location.search);
  const articleId = urlParams.get('id') || '1';
  const article = newsArticles[articleId];
  
  if (article) {
    document.getElementById('article-title').textContent = article.title;
    document.getElementById('article-img').src = article.image;
    document.getElementById('article-img').alt = article.title;
    document.getElementById('article-body').innerHTML = article.content;
    document.title = article.title + ' | Keylane Logistics';
    
    // Update meta
    document.querySelector('.article-category').textContent = article.category;
    document.querySelector('.article-date').textContent = article.date;
    
    // Update tags
    const tagsContainer = document.querySelector('.article-tags');
    tagsContainer.innerHTML = article.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadArticle);
