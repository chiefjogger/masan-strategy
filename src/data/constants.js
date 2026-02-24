// Masan Financial Data
export const MASAN_FINANCIALS = {
  fy2024: {
    revenue: 83178, // VND Bn
    revenueUSD: 3.3,
    npatPreMI: 4270,
    npatPostMI: 2000,
    ebitda: 12500, // estimated from leverage
    netDebtEBITDA: 2.9,
    cash: 19226,
  },
  fy2025: {
    revenue: 81600,
    revenueUSD: 3.14,
    npatPreMI: 6764,
    npatPostMI: 4200, // estimated
    ebitda: 15200, // estimated from improved leverage
    netDebtEBITDA: 2.74,
    fcf: 9309,
    capex: 1879,
  },
  fy2026E: {
    revenueBase: 95000, // 20% growth target from OGSM
    revenueHigh: 100000,
    npatPreMIBase: 8100, // double digit growth ~20%
    npatPreMIHigh: 9500,
    ebitdaBase: 18200,
    ebitdaHigh: 20000,
    targetROE: 0.20,
    targetMarketCap: 250000, // VND Bn (~$10B)
  },
};

export const WCM_FINANCIALS = {
  fy2024: { revenue: 32900, stores: 3828, ebit: 0 },
  fy2025: { revenue: 39000, stores: 4592, ebit: 1000, revenuePerStore: 8.5 },
  fy2026E: { revenueBase: 46800, storesBase: 5600, revenueHigh: 50000, storesHigh: 6100 },
};

export const MCH_FINANCIALS = {
  fy2024: { revenue: 30800, growth: 0.094 },
  fy2025E: { revenue: 33600, growth: 0.09 },
  fy2026E: { revenueBase: 37000, growth: 0.10 },
};

// Revenue growth trajectory
export const REVENUE_TRAJECTORY = [
  { year: 'FY2023', msn: 78300, wcm: 30000, mch: 28200, label: 'Actual' },
  { year: 'FY2024', msn: 83178, wcm: 32900, mch: 30800, label: 'Actual' },
  { year: 'FY2025', msn: 81600, wcm: 39000, mch: 33600, label: 'Actual' },
  { year: 'FY2026E', msn: 95000, wcm: 46800, mch: 37000, label: 'Target' },
  { year: 'FY2027E', msn: 114000, wcm: 58500, mch: 40700, label: 'Target' },
  { year: 'FY2028E', msn: 137000, wcm: 73000, mch: 44800, label: 'Target' },
  { year: 'FY2030E', msn: 250000, wcm: 120000, mch: 55000, label: 'Aspiration' },
];

// EBITDA impact model for projects
export const PROJECT_IMPACTS = [
  {
    id: 1,
    name: 'Dynamic Pricing Engine',
    shortName: 'Pricing',
    revenueBase: 39000, // WCM FY2025 revenue
    impactLow: 0.005,
    impactMid: 0.010,
    impactHigh: 0.015,
    timeToValue: 8, // weeks
    implementationCost: 0.5, // VND Bn
    confidence: 0.92,
    color: '#00614a',
  },
  {
    id: 2,
    name: 'Demand Forecasting & Inventory AI',
    shortName: 'Demand AI',
    revenueBase: 39000,
    impactLow: 0.005,
    impactMid: 0.012,
    impactHigh: 0.020,
    timeToValue: 4,
    implementationCost: 0.3,
    confidence: 0.95,
    color: '#2563eb',
  },
  {
    id: 3,
    name: 'Personalized Promotion Engine',
    shortName: 'Promo AI',
    revenueBase: 39000,
    impactLow: 0.003,
    impactMid: 0.007,
    impactHigh: 0.010,
    timeToValue: 6,
    implementationCost: 0.4,
    confidence: 0.90,
    color: '#c5a44e',
  },
  {
    id: 4,
    name: 'General Trade Analytics Platform',
    shortName: 'GT Analytics',
    revenueBase: 25000, // GT distribution revenue proxy
    impactLow: 0.008,
    impactMid: 0.015,
    impactHigh: 0.025,
    timeToValue: 12,
    implementationCost: 0.8,
    confidence: 0.85,
    color: '#7c3aed',
  },
  {
    id: 5,
    name: 'Strategic Decision Intelligence',
    shortName: 'Strategy AI',
    revenueBase: 81600, // Group level
    impactLow: 0.002,
    impactMid: 0.005,
    impactHigh: 0.008,
    timeToValue: 4,
    implementationCost: 0.2,
    confidence: 0.93,
    color: '#059669',
  },
];

// Store expansion data
export const STORE_EXPANSION = [
  { year: '2020', count: 2900, format: 'Legacy VinMart' },
  { year: '2021', count: 2800, format: 'Rationalization' },
  { year: '2022', count: 3200, format: 'WinMart rebrand' },
  { year: '2023', count: 3500, format: 'Stabilization' },
  { year: '2024', count: 3828, format: 'Expansion restart' },
  { year: '2025', count: 4592, format: 'Acceleration' },
  { year: '2026E', count: 5800, format: 'Scale-up' },
  { year: '2028E', count: 10000, format: 'National' },
  { year: '2030E', count: 30000, format: 'Aspiration' },
];

// WIN membership growth
export const MEMBERSHIP_GROWTH = [
  { period: 'Launch 2023', members: 3 },
  { period: 'YE 2023', members: 8 },
  { period: 'YE 2024', members: 11 },
  { period: 'YE 2025E', members: 18 },
  { period: 'YE 2026E', members: 30 },
  { period: '2030E', members: 50 },
];

// Competitive landscape
export const COMPETITORS = [
  { name: 'WinCommerce', stores: 4597, revenue: 38979, revPerStore: 8.5, format: 'Minimart/Super', owner: 'Masan', color: '#00614a' },
  { name: 'Bach Hoa Xanh', stores: 2129, revenue: 41000, revPerStore: 19.3, format: 'Minimart', owner: 'MWG', color: '#f59e0b' },
  { name: 'Saigon Co.op', stores: 128, revenue: 12000, revPerStore: 93.8, format: 'Supermarket', owner: 'Cooperative', color: '#dc2626' },
  { name: 'Central Retail', stores: 40, revenue: 6000, revPerStore: 150, format: 'Hypermarket', owner: 'Central Group', color: '#7c3aed' },
  { name: 'AEON Vietnam', stores: 6, revenue: 8000, revPerStore: 1333, format: 'Hypermarket', owner: 'AEON Japan', color: '#2563eb' },
];

export const IMPLEMENTATION_TIMELINE = [
  // Project 1: Dynamic Pricing
  { project: 1, phase: 'Data Extraction & EDA', start: 0, duration: 2, type: 'data' },
  { project: 1, phase: 'Price Elasticity Models', start: 2, duration: 3, type: 'model' },
  { project: 1, phase: 'Markdown Optimization', start: 5, duration: 2, type: 'model' },
  { project: 1, phase: 'Pilot 50 Stores', start: 7, duration: 4, type: 'pilot' },
  { project: 1, phase: 'Full Rollout', start: 11, duration: 8, type: 'scale' },
  // Project 2: Demand Forecasting
  { project: 2, phase: 'POS Data Pipeline', start: 0, duration: 2, type: 'data' },
  { project: 2, phase: 'LightGBM Forecaster', start: 2, duration: 2, type: 'model' },
  { project: 2, phase: 'Inventory Optimization', start: 4, duration: 3, type: 'model' },
  { project: 2, phase: 'Fresh Category Pilot', start: 7, duration: 4, type: 'pilot' },
  { project: 2, phase: 'Cross-Category Rollout', start: 11, duration: 6, type: 'scale' },
  // Project 3: Personalized Promotions
  { project: 3, phase: 'WiN Data Integration', start: 0, duration: 3, type: 'data' },
  { project: 3, phase: 'RFM Segmentation', start: 3, duration: 2, type: 'model' },
  { project: 3, phase: 'Propensity Models', start: 5, duration: 3, type: 'model' },
  { project: 3, phase: 'A/B Test Campaigns', start: 8, duration: 4, type: 'pilot' },
  { project: 3, phase: 'Automation & Scale', start: 12, duration: 6, type: 'scale' },
  // Project 4: GT Analytics
  { project: 4, phase: 'GT Data Audit', start: 2, duration: 3, type: 'data' },
  { project: 4, phase: 'Outlet Scoring Model', start: 5, duration: 4, type: 'model' },
  { project: 4, phase: 'Route Optimization', start: 9, duration: 3, type: 'model' },
  { project: 4, phase: 'Region Pilot', start: 12, duration: 5, type: 'pilot' },
  { project: 4, phase: 'National Scale', start: 17, duration: 8, type: 'scale' },
  // Project 5: Strategy AI
  { project: 5, phase: 'Financial Data Lake', start: 0, duration: 2, type: 'data' },
  { project: 5, phase: 'Automated Reporting', start: 2, duration: 2, type: 'model' },
  { project: 5, phase: 'Scenario Modeling', start: 4, duration: 3, type: 'model' },
  { project: 5, phase: 'Board Deck Automation', start: 7, duration: 2, type: 'pilot' },
  { project: 5, phase: 'Full Decision Platform', start: 9, duration: 6, type: 'scale' },
];
