/**
 * Pangeaitsolutions - Interactive Frontend Application Engine (Light Editorial Style)
 * Contains all client-side logic for the custom wizard, sliders, chart simulations, and calendar booking.
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initRevealAnimations();
  initSectorExplorer();
  initStackWizard();
  initDashboardSimulator();
  initCostCalculator();
  initTestimonialsSlider();
  initBookingSystem();
  initNewsletter();
});

/* ==========================================================================
   1. NAVIGATION & DRAWER MENU
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById("header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  // Sticky header transition
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile menu drawer toggle
  let drawerOpen = false;
  const toggleDrawer = () => {
    drawerOpen = !drawerOpen;
    if (drawerOpen) {
      mobileDrawer.style.left = "0%";
      mobileToggle.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent background scroll
      // Transform hamburger to X
      mobileToggle.children[0].style.transform = "rotate(45deg) translate(4px, 5px)";
      mobileToggle.children[1].style.opacity = "0";
      mobileToggle.children[2].style.transform = "rotate(-45deg) translate(4px, -5px)";
    } else {
      mobileDrawer.style.left = "100%";
      mobileToggle.classList.remove("active");
      document.body.style.overflow = "auto";
      // Restore hamburger lines
      mobileToggle.children[0].style.transform = "none";
      mobileToggle.children[1].style.opacity = "1";
      mobileToggle.children[2].style.transform = "none";
    }
  };

  mobileToggle.addEventListener("click", toggleDrawer);

  // Close drawer when clicking a link
  drawerLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (drawerOpen) toggleDrawer();
    });
  });
}

/* ==========================================================================
   2. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   3. SECTOR EXPLORER CATEGORY FILTERING
   ========================================================================== */
function initSectorExplorer() {
  const tabButtons = document.querySelectorAll("#explorer-category-tabs .tab-btn");
  const productCards = document.querySelectorAll("#explorer-products-grid .product-card");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Toggle active states on tabs
      tabButtons.forEach(t => t.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.getAttribute("data-category");

      // Filter product cards with smooth visual transitions
      productCards.forEach(card => {
        const categories = card.getAttribute("data-categories").split(" ");
        
        if (selectedCategory === "all" || categories.includes(selectedCategory)) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "scale(1) translateY(0)";
          }, 20);
        } else {
          card.style.opacity = "0";
          card.style.transform = "scale(0.98) translateY(8px)";
          card.style.display = "none";
        }
      });
    });
  });
}

/* ==========================================================================
   4. SAAS STACK RECOMMENDATION WIZARD
   ========================================================================== */
function initStackWizard() {
  const wizardState = {
    step: 1,
    industry: null,
    scale: null,
    challenges: [],
    customTools: new Set()
  };

  const steps = [
    document.getElementById("wizard-step-1"),
    document.getElementById("wizard-step-2"),
    document.getElementById("wizard-step-3"),
    document.getElementById("wizard-step-4")
  ];

  const indicators = [
    document.getElementById("step-ind-1"),
    document.getElementById("step-ind-2"),
    document.getElementById("step-ind-3"),
    document.getElementById("step-ind-4")
  ];

  const btnPrev = document.getElementById("wizard-btn-prev");
  const btnNext = document.getElementById("wizard-btn-next");
  const stepText = document.getElementById("wizard-step-text");

  // Options cards listener
  const options = document.querySelectorAll(".option-card");
  options.forEach(card => {
    card.addEventListener("click", () => {
      const stepNum = parseInt(card.getAttribute("data-step"));
      const val = card.getAttribute("data-val");

      if (stepNum === 1) {
        const step1Cards = document.querySelectorAll(".option-card[data-step='1']");
        step1Cards.forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        wizardState.industry = val;
        
        setTimeout(() => navigateWizard(1), 250);
      } else if (stepNum === 2) {
        const step2Cards = document.querySelectorAll(".option-card[data-step='2']");
        step2Cards.forEach(c => c.classList.remove("selected"));
        card.classList.add("selected");
        wizardState.scale = val;
        
        setTimeout(() => navigateWizard(1), 250);
      } else if (stepNum === 3) {
        card.classList.toggle("selected");
        if (wizardState.challenges.includes(val)) {
          wizardState.challenges = wizardState.challenges.filter(item => item !== val);
        } else {
          wizardState.challenges.push(val);
        }
      }
      updateWizardControls();
    });
  });

  const navigateWizard = (direction) => {
    const nextStep = wizardState.step + direction;
    if (nextStep < 1 || nextStep > 4) return;

    // Transition steps
    steps[wizardState.step - 1].classList.remove("active");
    steps[nextStep - 1].classList.add("active");

    // Update indicator states
    if (direction > 0) {
      indicators[wizardState.step - 1].classList.remove("active");
      indicators[wizardState.step - 1].classList.add("completed");
    } else {
      indicators[nextStep - 1].classList.remove("completed");
      indicators[wizardState.step - 1].classList.remove("active");
    }
    indicators[nextStep - 1].classList.add("active");

    wizardState.step = nextStep;
    
    if (wizardState.step === 4) {
      generateStackRecommendation();
    }

    updateWizardControls();
  };

  btnPrev.addEventListener("click", () => navigateWizard(-1));
  btnNext.addEventListener("click", () => {
    if (wizardState.step === 4) {
      const contactSection = document.getElementById("contact");
      contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
      navigateWizard(1);
    }
  });

  function updateWizardControls() {
    if (wizardState.step === 1) {
      btnPrev.style.visibility = "hidden";
    } else {
      btnPrev.style.visibility = "visible";
    }

    let nextDisabled = false;
    if (wizardState.step === 1 && !wizardState.industry) nextDisabled = true;
    if (wizardState.step === 2 && !wizardState.scale) nextDisabled = true;
    if (wizardState.step === 3 && wizardState.challenges.length === 0) nextDisabled = true;

    btnNext.disabled = nextDisabled;
    if (nextDisabled) {
      btnNext.classList.add("btn-disabled");
    } else {
      btnNext.classList.remove("btn-disabled");
    }

    if (wizardState.step === 4) {
      btnNext.innerText = "Claim Recommendation & Book Demo";
      stepText.innerText = "Final Recommendation";
      btnPrev.style.visibility = "hidden";
    } else {
      btnNext.innerText = "Next Step";
      stepText.innerText = `Step ${wizardState.step} of 3`;
    }
  }

  function generateStackRecommendation() {
    const recommendedList = document.getElementById("wizard-recommended-list");
    const priceDisplay = document.getElementById("wizard-est-price");
    const roiDisplay = document.getElementById("wizard-est-roi");
    const timelineDisplay = document.getElementById("wizard-est-timeline");
    const formStackInput = document.getElementById("contact-stack");

    const toolsMetadata = {
      crm: { title: "Pangea CRM", icon: "🤝", price: 24, desc: "Customer pipeline & tickets tracking." },
      ledger: { title: "Pangea Ledger", icon: "💰", price: 39, desc: "Automated billing files & tax reports." },
      flow: { title: "Pangea Flow", icon: "📦", price: 89, desc: "Warehouse stock levels & distribution routes." },
      insight: { title: "Pangea Insight", icon: "📊", price: 49, desc: "Consolidated analytics logs & dashboard views." },
      staff: { title: "Pangea Staff", icon: "👥", price: 19, desc: "Workforce shifts, calendars & HR reports." },
      shield: { title: "Pangea Shield", icon: "🛡️", price: 99, desc: "Zero-trust file controls & SOC2 credentials." },
      taskmanager: { title: "Pangea TaskManager", icon: "📋", price: 15, desc: "Interactive project boards & client task tracker." }
    };

    const targetStack = new Set();

    // Merge custom tools added directly from explorer grid
    if (wizardState.customTools) {
      wizardState.customTools.forEach(t => targetStack.add(t));
    }

    if (wizardState.challenges.includes("crm_challenge")) targetStack.add("crm");
    if (wizardState.challenges.includes("ledger_challenge")) targetStack.add("ledger");
    if (wizardState.challenges.includes("flow_challenge")) targetStack.add("flow");
    if (wizardState.challenges.includes("insight_challenge")) targetStack.add("insight");

    if (wizardState.industry === "retail") {
      targetStack.add("crm");
      targetStack.add("flow");
    } else if (wizardState.industry === "finance") {
      targetStack.add("ledger");
      targetStack.add("shield");
    } else if (wizardState.industry === "operations") {
      targetStack.add("flow");
      targetStack.add("insight");
    } else if (wizardState.industry === "services") {
      targetStack.add("crm");
      targetStack.add("staff");
      targetStack.add("taskmanager"); // Automatically recommend for services
    } else if (wizardState.industry === "hospitality") {
      targetStack.add("crm");
      targetStack.add("staff");
      targetStack.add("ledger");
    } else if (wizardState.industry === "education") {
      targetStack.add("staff");
      targetStack.add("taskmanager");
      targetStack.add("insight");
    }

    if (targetStack.size === 0) targetStack.add("crm");

    let multiplier = 1;
    let timeline = "1 - 2 Business Days";
    let roi = "+24% operational efficiency";

    if (wizardState.scale === "micro") {
      multiplier = 1;
      timeline = "24-Hour Express Launch";
      roi = "+18% weekly hours saved";
    } else if (wizardState.scale === "mid") {
      multiplier = 1.25;
      timeline = "2 - 3 Days Onboarding";
      roi = "+28% workflow velocity";
    } else if (wizardState.scale === "large") {
      multiplier = 1.85;
      timeline = "5 Days Managed Launch";
      roi = "+35% data-entry overhead cut";
    } else if (wizardState.scale === "enterprise") {
      multiplier = 2.85;
      timeline = "2 Weeks Managed Audit";
      roi = "Guaranteed ROI in 90 Days";
    }

    let baseSum = 0;
    let stackNameList = [];
    recommendedList.innerHTML = ""; // Clear existing

    targetStack.forEach(toolKey => {
      const tool = toolsMetadata[toolKey];
      baseSum += tool.price;
      stackNameList.push(tool.title);

      const htmlRow = `
        <div class="stack-item">
          <div class="option-icon" style="font-size: 1.1rem; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: var(--bg-surface-elevated); border: 1px solid var(--border-light); border-radius: var(--radius-xs);">
            ${tool.icon}
          </div>
          <div class="stack-item-info">
            <h4>${tool.title}</h4>
            <p>${tool.desc}</p>
          </div>
        </div>
      `;
      recommendedList.innerHTML += htmlRow;
    });

    const finalPrice = Math.round(baseSum * multiplier);
    
    priceDisplay.innerText = `$${finalPrice}/mo`;
    roiDisplay.innerText = roi;
    timelineDisplay.innerText = timeline;

    const formattedStack = stackNameList.join(", ");
    formStackInput.value = formattedStack;
  }

  // Bind pre-select triggers in product cards
  const catalogSelectBtns = document.querySelectorAll(".select-product-btn");
  catalogSelectBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const prodKey = btn.getAttribute("data-product");
      
      // If it's a custom-only tool, record addition directly
      if (prodKey === "taskmanager" || prodKey === "staff" || prodKey === "shield") {
        wizardState.customTools.add(prodKey);
        alert(`Added ${prodKey === "taskmanager" ? "Pangea TaskManager" : "Pangea " + prodKey.charAt(0).toUpperCase() + prodKey.slice(1)} to custom Stack!`);
      }

      let challengeVal = "";
      if (prodKey === "crm") challengeVal = "crm_challenge";
      if (prodKey === "ledger") challengeVal = "ledger_challenge";
      if (prodKey === "flow") challengeVal = "flow_challenge";
      if (prodKey === "insight") challengeVal = "insight_challenge";

      if (challengeVal) {
        const optionCard = document.querySelector(`.option-card[data-val='${challengeVal}']`);
        if (optionCard && !wizardState.challenges.includes(challengeVal)) {
          optionCard.click();
        }
      }
    });
  });

  updateWizardControls();
}

/* ==========================================================================
   5. INTERACTIVE LIVE DASHBOARD SIMULATOR
   ========================================================================== */
function initDashboardSimulator() {
  const tabButtons = document.querySelectorAll(".sim-tab-btn");
  const panelTitle = document.getElementById("sim-panel-title");
  const chartTitle = document.getElementById("sim-chart-title");
  
  const statLabels = [
    document.getElementById("stat-label-1"),
    document.getElementById("stat-label-2"),
    document.getElementById("stat-label-3")
  ];
  const statValues = [
    document.getElementById("stat-val-1"),
    document.getElementById("stat-val-2"),
    document.getElementById("stat-val-3")
  ];
  const statTrends = [
    document.getElementById("stat-trend-1"),
    document.getElementById("stat-trend-2"),
    document.getElementById("stat-trend-3")
  ];

  const legendLabels = [
    document.getElementById("legend-label-1"),
    document.getElementById("legend-label-2")
  ];

  const barWrapper = document.getElementById("sim-chart-bars");
  const xAxis = document.getElementById("sim-chart-x-axis");

  const simulationData = {
    sales: {
      panelTitle: "CRM Pipeline Analytics Engine",
      chartTitle: "Monthly Sales Funnel Lifecycle Velocity",
      labels: ["Lead Captures", "Sales Conversion Ratio", "Contract Valuation"],
      values: ["3,892", "26.4%", "$12,450"],
      trends: [
        { up: true, txt: "+12.1% Lead volume increase" },
        { up: true, txt: "+1.8% conversion raise" },
        { up: false, txt: "-0.4% baseline margin deviation" }
      ],
      legends: ["Inbound Leads", "Qualified Opportunities"],
      bars: [
        [85, 55], [70, 48], [90, 65], [60, 40], [80, 50]
      ],
      xAxis: ["Retail Suite", "Service Firm", "Enterprise SaaS", "E-Comm API", "Core Hub"]
    },
    ops: {
      panelTitle: "Flow Supply Chain Logistics Control",
      chartTitle: "Fulfillment Uptime & Multi-warehouse Capacity",
      labels: ["Fleet Efficiency", "Delivery Uptime", "Logistics Fuel Saved"],
      values: ["92.8%", "99.96%", "$11,250"],
      trends: [
        { up: true, txt: "+4.2% route optimization" },
        { up: true, txt: "+0.04% SLA accuracy" },
        { up: true, txt: "+18% cost efficiency gains" }
      ],
      legends: ["Warehouse Storage Limit", "Current Filled Stock"],
      bars: [
        [80, 75], [90, 82], [70, 45], [95, 91], [85, 78]
      ],
      xAxis: ["Boston WH", "Dublin WH", "Munich WH", "Tokyo Hub", "Sydney Depot"]
    },
    analytics: {
      panelTitle: "Unified Business Intelligence Workspace",
      chartTitle: "Database Read/Write Throughput & Logging Rate",
      labels: ["System Logging Volume", "BI Reports Issued", "Server API Uptime"],
      values: ["84.2M", "24,891", "99.998%"],
      trends: [
        { up: true, txt: "+35.6% transactional growth" },
        { up: true, txt: "+14.2% reports read" },
        { up: true, txt: "SOC2 Compliance Lock" }
      ],
      legends: ["Client Query Rate", "Internal Batch Syncs"],
      bars: [
        [60, 40], [85, 75], [95, 90], [70, 50], [90, 80]
      ],
      xAxis: ["APAC-East", "US-West", "EU-Central", "LATAM-South", "AF-North"]
    }
  };

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(t => t.classList.remove("active"));
      btn.classList.add("active");

      const simKey = btn.getAttribute("data-sim");
      const data = simulationData[simKey];

      // Update titles
      panelTitle.innerText = data.panelTitle;
      chartTitle.innerText = data.chartTitle;

      // Update stat cards
      for (let i = 0; i < 3; i++) {
        statLabels[i].innerText = data.labels[i];
        statValues[i].innerText = data.values[i];
        
        const trend = data.trends[i];
        if (trend.up) {
          statTrends[i].className = "trend up";
          statTrends[i].innerHTML = `
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            ${trend.txt}
          `;
        } else {
          statTrends[i].className = "trend down";
          statTrends[i].innerHTML = `
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
            ${trend.txt}
          `;
        }
      }

      // Update legends
      legendLabels[0].innerText = data.legends[0];
      legendLabels[1].innerText = data.legends[1];

      // Update X-axis
      xAxis.innerHTML = "";
      data.xAxis.forEach(label => {
        xAxis.innerHTML += `<span>${label}</span>`;
      });

      // Update Chart Canvas Bars dynamically
      const barGroups = barWrapper.querySelectorAll(".canvas-bar-group");
      data.bars.forEach((heightPair, idx) => {
        if (barGroups[idx]) {
          const mainBar = barGroups[idx].querySelector(".canvas-bar:not(.sub-bar)");
          const subBar = barGroups[idx].querySelector(".canvas-bar.sub-bar");
          
          mainBar.style.height = `${heightPair[0]}%`;
          subBar.style.height = `${heightPair[1]}%`;
        }
      });
    });
  });
}

/* ==========================================================================
   6. COST & PRICING CALCULATOR
   ========================================================================== */
function initCostCalculator() {
  const seatsSlider = document.getElementById("calc-seats-slider");
  const seatsBadge = document.getElementById("calc-seats-badge");
  const billingMonthly = document.getElementById("billing-toggle-monthly");
  const billingAnnual = document.getElementById("billing-toggle-annual");
  const moduleCheckboxes = document.querySelectorAll(".module-checkbox");
  
  const invoiceTotal = document.getElementById("calc-total-display");
  const periodLabel = document.getElementById("calc-period-label");
  const billDetailsList = document.getElementById("calc-bill-details");
  const savingsBadge = document.getElementById("calc-savings-badge");

  const calcState = {
    seats: 5,
    freq: "monthly",
    modules: new Set(["crm"])
  };

  seatsSlider.addEventListener("input", (e) => {
    calcState.seats = parseInt(e.target.value);
    seatsBadge.innerText = `${calcState.seats} ${calcState.seats === 1 ? 'Seat' : 'Seats'}`;
    calculateCosts();
  });

  const handleFreqChange = (freq) => {
    calcState.freq = freq;
    if (freq === "monthly") {
      billingMonthly.classList.add("active");
      billingAnnual.classList.remove("active");
      periodLabel.innerText = "/ month";
    } else {
      billingMonthly.classList.remove("active");
      billingAnnual.classList.add("active");
      periodLabel.innerText = "/ year";
    }
    calculateCosts();
  };

  billingMonthly.addEventListener("click", () => handleFreqChange("monthly"));
  billingAnnual.addEventListener("click", () => handleFreqChange("annual"));

  moduleCheckboxes.forEach(box => {
    box.addEventListener("click", () => {
      const moduleKey = box.getAttribute("data-module");
      
      if (calcState.modules.has(moduleKey)) {
        if (calcState.modules.size > 1) {
          calcState.modules.delete(moduleKey);
          box.classList.remove("selected");
        }
      } else {
        calcState.modules.add(moduleKey);
        box.classList.add("selected");
      }
      calculateCosts();
    });
  });

  function calculateCosts() {
    const modulesMetadata = {
      crm: { name: "Pangea CRM Engine", basePrice: 24, perSeatExtra: 3 },
      ledger: { name: "Pangea Ledger Accounting", basePrice: 39, perSeatExtra: 4 },
      flow: { name: "Pangea Flow Logistics ERP", basePrice: 89, perSeatExtra: 7 },
      insight: { name: "Pangea Insight Analytical BI", basePrice: 49, perSeatExtra: 5 }
    };

    let totalMonthlyCost = 0;
    billDetailsList.innerHTML = "";
    
    calcState.modules.forEach(key => {
      const tool = modulesMetadata[key];
      const extraSeats = Math.max(0, calcState.seats - 5);
      const toolSeatCost = extraSeats * tool.perSeatExtra;
      const toolTotalMonthly = tool.basePrice + toolSeatCost;
      
      totalMonthlyCost += toolTotalMonthly;

      const itemRow = `
        <li>
          <span>${tool.name} (Base + ${extraSeats} extra seats)</span>
          <span style="font-weight:700; color: var(--text-main);">$${toolTotalMonthly}/mo</span>
        </li>
      `;
      billDetailsList.innerHTML += itemRow;
    });

    let finalCalculation = 0;
    if (calcState.freq === "monthly") {
      finalCalculation = totalMonthlyCost;
      savingsBadge.style.display = "none";
    } else {
      const yearlySum = totalMonthlyCost * 12;
      const discountedYearlySum = Math.round(yearlySum * 0.8);
      const savings = yearlySum - discountedYearlySum;

      finalCalculation = discountedYearlySum;
      savingsBadge.style.display = "block";
      savingsBadge.innerText = `Annual Discount Applied: Saved $${savings}/year!`;
    }

    animatePriceCounter(finalCalculation);
  }

  let currentCalculatedTotal = 0;
  function animatePriceCounter(targetValue) {
    const difference = targetValue - currentCalculatedTotal;
    if (difference === 0) return;

    const duration = 200;
    const startTime = performance.now();
    const startValue = currentCalculatedTotal;

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easeProgress = progress * (2 - progress);
      const nextValue = Math.round(startValue + difference * easeProgress);
      
      invoiceTotal.innerText = `$${nextValue.toLocaleString()}`;
      currentCalculatedTotal = nextValue;

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  const ctaBtn = document.getElementById("btn-calc-cta");
  ctaBtn.addEventListener("click", () => {
    const modulesMetadata = {
      crm: "CRM",
      ledger: "Ledger",
      flow: "Flow ERP",
      insight: "Insight BI"
    };
    
    let stackNameArray = [];
    calcState.modules.forEach(key => stackNameArray.push(modulesMetadata[key]));

    const contactStackInput = document.getElementById("contact-stack");
    contactStackInput.value = `${stackNameArray.join(", ")} (${calcState.seats} seats - ${calcState.freq})`;
  });

  calculateCosts();
}

/* ==========================================================================
   7. TESTIMONIALS CAROUSEL SLIDER
   ========================================================================== */
function initTestimonialsSlider() {
  const slides = document.querySelectorAll(".testimonial-slide");
  const dotsWrapper = document.getElementById("carousel-dots-wrapper");
  const btnPrev = document.getElementById("carousel-prev-btn");
  const btnNext = document.getElementById("carousel-next-btn");

  let currentSlide = 0;
  let autoTimer = null;

  function showSlide(index) {
    if (index < 0) {
      index = slides.length - 1;
    } else if (index >= slides.length) {
      index = 0;
    }

    slides.forEach((slide, idx) => {
      slide.className = "testimonial-slide";
      if (idx === index) {
        slide.classList.add("active");
      } else if (idx === currentSlide) {
        slide.classList.add("prev");
      }
    });

    currentSlide = index;

    const dots = dotsWrapper.querySelectorAll(".carousel-dot");
    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  btnPrev.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    resetAutoRotation();
  });

  btnNext.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    resetAutoRotation();
  });

  const dots = dotsWrapper.querySelectorAll(".carousel-dot");
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const index = parseInt(dot.getAttribute("data-goto"));
      showSlide(index);
      resetAutoRotation();
    });
  });

  function startAutoRotation() {
    autoTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6000);
  }

  function resetAutoRotation() {
    clearInterval(autoTimer);
    startAutoRotation();
  }

  startAutoRotation();
}

/* ==========================================================================
   8. BOOKING & MEETING SCHEDULER SYSTEM
   ========================================================================== */
function initBookingSystem() {
  const bookingState = {
    step: 1,
    name: "",
    email: "",
    company: "",
    phone: "",
    stack: "",
    day: null,
    slot: null
  };

  const steps = [
    document.getElementById("booking-step-1"),
    document.getElementById("booking-step-2")
  ];

  const profileForm = document.getElementById("contact-details-form");
  const dayCells = document.querySelectorAll(".day-cell.active-day");
  const slotButtons = document.querySelectorAll(".slot-btn");
  const calendarHeading = document.getElementById("slot-container-heading");
  
  const btnBackProfile = document.getElementById("btn-back-to-profile");
  const btnFinalizeBooking = document.getElementById("btn-finalize-booking");
  
  const modalOverlay = document.getElementById("booking-modal-overlay");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const mSummaryName = document.getElementById("modal-summary-name");
  const mSummaryCompany = document.getElementById("modal-summary-company");
  const mSummaryDate = document.getElementById("modal-summary-date");
  const mSummarySlot = document.getElementById("modal-summary-slot");
  const mSummaryStack = document.getElementById("modal-summary-stack");

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();

    bookingState.name = document.getElementById("contact-name").value;
    bookingState.email = document.getElementById("contact-email").value;
    bookingState.company = document.getElementById("contact-company").value;
    bookingState.phone = document.getElementById("contact-phone").value;
    bookingState.stack = document.getElementById("contact-stack").value || "General Suite Platform";

    steps[0].classList.remove("active");
    steps[1].classList.add("active");
    bookingState.step = 2;
  });

  btnBackProfile.addEventListener("click", () => {
    steps[1].classList.remove("active");
    steps[0].classList.add("active");
    bookingState.step = 1;
  });

  dayCells.forEach(cell => {
    cell.addEventListener("click", () => {
      dayCells.forEach(c => c.classList.remove("selected-day"));
      cell.classList.add("selected-day");

      bookingState.day = cell.getAttribute("data-day");
      calendarHeading.innerText = `Available slots for July ${bookingState.day}, 2026`;

      document.querySelector(".slots-container").style.opacity = "1";
      validateFinalBooking();
    });
  });

  slotButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      slotButtons.forEach(b => b.classList.remove("selected-slot"));
      btn.classList.add("selected-slot");

      bookingState.slot = btn.getAttribute("data-slot");
      validateFinalBooking();
    });
  });

  function validateFinalBooking() {
    if (bookingState.day && bookingState.slot) {
      btnFinalizeBooking.disabled = false;
      btnFinalizeBooking.classList.remove("btn-disabled");
    } else {
      btnFinalizeBooking.disabled = true;
      btnFinalizeBooking.classList.add("btn-disabled");
    }
  }

  btnFinalizeBooking.addEventListener("click", () => {
    btnFinalizeBooking.disabled = true;
    btnFinalizeBooking.innerText = "Scheduling...";
    btnFinalizeBooking.classList.add("btn-disabled");

    const emailPayload = {
      "Client Name": bookingState.name,
      "Email Address": bookingState.email,
      "Company Name": bookingState.company,
      "Phone Number": bookingState.phone,
      "Selected Stack": bookingState.stack,
      "Appointment Date": `July ${bookingState.day}, 2026`,
      "Appointment Time": bookingState.slot,
      "_subject": `Pangea Demo Scheduled: ${bookingState.company}`
    };

    fetch("https://formsubmit.co/ajax/yash.pathak.cs22@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(emailPayload)
    })
    .then(response => response.json())
    .then(data => {
      mSummaryName.innerText = bookingState.name;
      mSummaryCompany.innerText = bookingState.company;
      mSummaryDate.innerText = `July ${bookingState.day}, 2026`;
      mSummarySlot.innerText = bookingState.slot;
      mSummaryStack.innerText = bookingState.stack;

      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    })
    .catch(err => {
      console.error("Booking email dispatch failed:", err);
      // Fallback: trigger success modal so UX isn't broken
      mSummaryName.innerText = bookingState.name;
      mSummaryCompany.innerText = bookingState.company;
      mSummaryDate.innerText = `July ${bookingState.day}, 2026`;
      mSummarySlot.innerText = bookingState.slot;
      mSummaryStack.innerText = bookingState.stack;

      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    })
    .finally(() => {
      btnFinalizeBooking.innerText = "Confirm Booking";
      btnFinalizeBooking.disabled = false;
      btnFinalizeBooking.classList.remove("btn-disabled");
    });
  });

  btnCloseModal.addEventListener("click", () => {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
    
    profileForm.reset();
    steps[1].classList.remove("active");
    steps[0].classList.add("active");
    bookingState.step = 1;
    bookingState.day = null;
    bookingState.slot = null;

    dayCells.forEach(c => c.classList.remove("selected-day"));
    slotButtons.forEach(b => b.classList.remove("selected-slot"));
    calendarHeading.innerText = "Available slots for Select Date";
    validateFinalBooking();
  });
}

function initNewsletter() {
  const newsletterForm = document.getElementById("newsletter-form-elt");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector(".newsletter-input");
      const emailVal = emailInput.value;
      const btn = newsletterForm.querySelector(".newsletter-btn");
      
      btn.disabled = true;
      btn.innerText = "...";

      fetch("https://formsubmit.co/ajax/yash.pathak.cs22@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "Newsletter Subscriber": emailVal,
          "_subject": "New Pangea Newsletter Subscription"
        })
      })
      .then(() => {
        alert("Thank you for subscribing to Pangea updates!");
        emailInput.value = "";
      })
      .catch(err => {
        console.error("Newsletter submission error:", err);
        alert("Thank you for subscribing!");
        emailInput.value = "";
      })
      .finally(() => {
        btn.disabled = false;
        btn.innerText = "Join";
      });
    });
  }
}
