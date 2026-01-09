/**
 * Case Detail Page - Dynamic Content Loading
 */

// Case studies data
const caseStudies = {
  1: {
    title: "Sea-Rail Intermodal Export",
    category: "Multimodal",
    image: "../images/case-1.png",
    overview: "This project involved coordinating multiple transport modes to optimize delivery times and costs for a major manufacturing client shipping goods from inland China to Latin America.",
    challenge: "The client needed to ship large quantities of industrial goods from Chengdu to multiple destinations in South America. Traditional routing via coastal ports added significant time and cost to the supply chain.",
    solution: "We developed an integrated sea-rail solution utilizing the China-Europe Railway Express to transport goods to European ports, followed by ocean freight to Latin American destinations. This innovative approach reduced transit time by 15 days compared to traditional routing.",
    results: [
      "15-day reduction in transit time",
      "20% cost savings on logistics",
      "Improved supply chain reliability",
      "Carbon footprint reduction"
    ],
    highlights: [
      { number: "15", label: "Days Saved" },
      { number: "20%", label: "Cost Reduction" },
      { number: "500+", label: "TEUs Shipped" },
      { number: "100%", label: "On-Time Delivery" }
    ]
  },
  2: {
    title: "Coffee Beans Sea Export",
    category: "Agriculture",
    image: "../images/case-2.png",
    overview: "Specialized handling and shipping solutions for premium agricultural products from South America to Asian markets, ensuring product quality throughout the journey.",
    challenge: "The client required temperature-controlled shipping for high-value coffee beans, with strict quality control requirements and tight delivery schedules to meet seasonal demand.",
    solution: "We implemented a comprehensive cold chain solution with real-time temperature monitoring, optimized vessel selection for consistent reefer conditions, and coordinated customs clearance to minimize port dwell time.",
    results: [
      "Zero product quality incidents",
      "98% on-time delivery rate",
      "15% reduction in transit damage",
      "Streamlined documentation process"
    ],
    highlights: [
      { number: "0", label: "Quality Issues" },
      { number: "98%", label: "On-Time Rate" },
      { number: "200+", label: "Containers/Year" },
      { number: "5", label: "Countries Served" }
    ]
  },
  3: {
    title: "Heavy Machinery Export",
    category: "Heavy Cargo",
    image: "../images/case-3.png",
    overview: "Expert handling of oversized cargo including tractors and industrial equipment, requiring specialized lifting equipment and careful route planning.",
    challenge: "Shipping oversized agricultural machinery from China to Brazil presented unique challenges including port handling limitations, vessel availability for heavy lift cargo, and complex customs requirements.",
    solution: "Our project cargo team developed a customized solution including specialized flat-rack containers, coordinated with ports for heavy lift equipment, and managed all regulatory requirements for oversized cargo.",
    results: [
      "Successful delivery of 50+ units",
      "No damage during transit",
      "Optimized shipping costs",
      "Established regular shipping route"
    ],
    highlights: [
      { number: "50+", label: "Units Shipped" },
      { number: "0", label: "Damage Claims" },
      { number: "25%", label: "Cost Savings" },
      { number: "30", label: "Days Transit" }
    ]
  },
  4: {
    title: "Dried Fruits Sea Export",
    category: "Food & Beverage",
    image: "../images/case-4.png",
    overview: "Temperature-controlled shipping for premium dried fruits from Xinjiang to Latin American markets, maintaining product quality and freshness throughout the journey.",
    challenge: "Xinjiang dried fruits required careful handling to maintain freshness and quality during the long journey to Latin America. Temperature and humidity control were critical factors.",
    solution: "We provided a complete cold chain solution with controlled atmosphere containers, real-time monitoring, and expedited customs clearance to ensure minimum transit time and optimal product condition.",
    results: [
      "100% product quality maintained",
      "Expanded to 3 new markets",
      "Reduced transit time by 7 days",
      "Established long-term partnership"
    ],
    highlights: [
      { number: "100%", label: "Quality Rate" },
      { number: "3", label: "New Markets" },
      { number: "7", label: "Days Faster" },
      { number: "300+", label: "TEUs Annually" }
    ]
  },
  5: {
    title: "Fertilizer Sea Export",
    category: "Chemicals",
    image: "../images/case-5.png",
    overview: "Bulk shipping solutions for chemical and fertilizer products with full safety compliance, handling hazardous materials with expertise and care.",
    challenge: "Shipping bulk fertilizer requires compliance with strict hazardous materials regulations, specialized vessel selection, and careful documentation to ensure smooth customs clearance.",
    solution: "Our dangerous goods team managed all aspects of the shipment including IMDG classification, proper documentation, vessel booking with appropriate certifications, and coordination with destination port authorities.",
    results: [
      "Full regulatory compliance",
      "Zero safety incidents",
      "Competitive freight rates",
      "Regular monthly shipments"
    ],
    highlights: [
      { number: "100%", label: "Compliance" },
      { number: "0", label: "Incidents" },
      { number: "10K+", label: "Tons Shipped" },
      { number: "12", label: "Monthly Voyages" }
    ]
  }
};

// Load case content based on URL parameter
function loadCase() {
  const urlParams = new URLSearchParams(window.location.search);
  const caseId = urlParams.get('id') || '1';
  const caseData = caseStudies[caseId];
  
  if (caseData) {
    document.getElementById('case-title').textContent = caseData.title;
    document.getElementById('case-img').src = caseData.image;
    document.getElementById('case-img').alt = caseData.title;
    document.getElementById('case-category').textContent = caseData.category;
    document.title = caseData.title + ' | Keylane Logistics';
    
    // Build case body content
    const resultsHTML = caseData.results.map(r => `<li>${r}</li>`).join('');
    const highlightsHTML = caseData.highlights.map(h => `
      <div class="highlight-item">
        <span class="highlight-number">${h.number}</span>
        <span class="highlight-label">${h.label}</span>
      </div>
    `).join('');
    
    document.getElementById('case-body').innerHTML = `
      <div class="case-overview">
        <h2>Project Overview</h2>
        <p>${caseData.overview}</p>
      </div>
      
      <div class="case-details">
        <div class="detail-card">
          <h3>Challenge</h3>
          <p>${caseData.challenge}</p>
        </div>
        
        <div class="detail-card">
          <h3>Solution</h3>
          <p>${caseData.solution}</p>
        </div>
        
        <div class="detail-card">
          <h3>Results</h3>
          <ul>${resultsHTML}</ul>
        </div>
      </div>
      
      <div class="case-highlights">
        <h2>Key Highlights</h2>
        <div class="highlights-grid">${highlightsHTML}</div>
      </div>
    `;
    
    // Update related cases (show different cases)
    updateRelatedCases(caseId);
  }
}

// Update related cases based on current case
function updateRelatedCases(currentId) {
  const allIds = Object.keys(caseStudies);
  const relatedIds = allIds.filter(id => id !== currentId).slice(0, 2);
  
  const relatedGrid = document.querySelector('.related-cases-grid');
  if (relatedGrid) {
    relatedGrid.innerHTML = relatedIds.map(id => {
      const c = caseStudies[id];
      return `
        <a href="case-detail.html?id=${id}" class="related-case-card">
          <img src="${c.image}" alt="${c.title}">
          <div class="related-case-info">
            <span class="tag">${c.category}</span>
            <h4>${c.title}</h4>
          </div>
        </a>
      `;
    }).join('');
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', loadCase);
