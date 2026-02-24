# AI/ML Applications for FMCG Retail & Consumer Goods
## State-of-the-Art Research Brief — February 2026
## Focus: What Can Be Built with Agentic Coding (1 Director + AI Agents)

---

## Executive Summary

AI/ML is delivering measurable, at-scale value across FMCG retail. McKinsey estimates AI could add **$660 billion in annual value** to the CPG industry by 2030. Companies leading in digital and AI already show **3x greater total shareholder returns** versus sector peers. The arrival of agentic coding tools (Claude Code, multi-agent orchestration) has compressed development timelines dramatically — a single director with AI agents can now realistically build systems that previously required 10-15 person teams.

---

## 1. Demand Forecasting with ML

### Best Practices
- **Hybrid model architectures**: Combine gradient-boosted trees (XGBoost, LightGBM, CatBoost) for tabular features with LSTM/GRU networks for temporal patterns
- **Multi-horizon forecasting**: Walmart uses in-house multi-horizon recurrent neural networks (RNNs) forecasting across short/medium/long terms
- **Feature engineering**: Incorporate promotional calendars, weather, holidays, local events, competitive signals, and macroeconomic indicators
- **Ensemble methods**: Stack multiple model types; no single algorithm dominates across all SKU/store combinations
- **Continuous retraining**: Move from weekly to intra-day forecast updates (Walmart updates fresh produce forecasts multiple times daily)

### Accuracy Improvements — Specific Cases

| Company | Improvement | Details |
|---------|------------|---------|
| **Walmart** | 25% forecast accuracy gain | Multi-horizon RNNs incorporating events, global dynamics, historical trends. 10% reduction in out-of-stocks, 20% faster inventory turnover. Eden system saved ~$2B over 5 years in food waste. |
| **Amazon** | 30% reduction in forecasting errors | 15% improvement in on-time deliveries. Graph neural networks balance loads across warehouses, reducing bottlenecks by 40%. 98% on-time delivery maintained during 2024 holiday surge. |
| **Carrefour** | +15 points forecast accuracy (promotional) | Used CatBoost (gradient-boosted trees). Stockout detection reduced from 2 days to 1 hour. 40% food waste reduction by 2022. Up to 40% additional revenue on single items via assortment optimization. |
| **P&G** | Enhanced forecast precision | Lowered inventory costs through ML-driven demand sensing |
| **Kraft Heinz** | ~$700M savings (2023) | ML-powered demand forecasting + automation; additional $173M in Q1 2024 |

### Quantified Impact Ranges (Industry Benchmarks)
- **Forecast error reduction**: 20-65% (McKinsey/Gartner/BCG consensus)
- **Inventory cost reduction**: 20-35% (with AI-driven demand planning)
- **Revenue uplift from better availability**: 1-3% (McKinsey: 10-20% forecast improvement → 5% lower inventory costs, up to 3% revenue gain)
- **Lost sales reduction**: up to 65%
- **Operational cost reduction**: 15% average for AI-adopting retailers

### Confidence Assessment
- High confidence (multiple corroborating sources): 15-30% forecast accuracy improvement is achievable with clean data and proper feature engineering
- Medium confidence: 40-65% improvement claims likely represent best-case scenarios with specific SKU categories or crisis-period comparisons
- The personal-care case from McKinsey (13% accuracy improvement, 40% shortage decrease, 35% inventory decrease) represents a realistic, well-documented mid-range outcome

---

## 2. Dynamic Pricing Optimization

### Algorithms That Work
1. **Demand-based pricing engines**: ML models estimating price elasticity at SKU/store/time granularity
2. **Reinforcement learning**: For real-time price adjustment learning optimal policies through exploration/exploitation
3. **Gradient-boosted trees + elasticity models**: Most common in production; CatBoost/LightGBM predicting demand curves
4. **Competitive intelligence models**: Real-time scraping + NLP to track competitor prices
5. **Multi-objective optimization**: Balancing revenue, margin, market share, and customer perception simultaneously

### Typical Margin Uplift
- **2-8% gross profit uplift** is the commonly cited range across consulting reports
- **Specific case**: Eastern European electronics retailer achieved **4.5% gross profit uplift** using Competera's demand-based engine
- **McKinsey**: Sales lifts of **up to 5%** when real-time engines replace static pricing
- **BCG**: Dynamic pricing + automated pack/assortment recommendations can improve **EBITDA margins by 5+ points**
- **Consulting consensus**: "Double-digit margin gains when ML tunes elasticity at scale"

### Implementation Approaches
1. **Phase 1 (Months 1-3)**: Build elasticity estimation models per category using historical transaction data; implement competitive price tracking
2. **Phase 2 (Months 4-6)**: Deploy rule-constrained optimization (floors/ceilings based on brand strategy); A/B test in limited scope
3. **Phase 3 (Months 7-12)**: Scale to more categories; add reinforcement learning for continuous optimization; integrate promotion planning

### Regulatory Considerations
- FTC issued 6(b) orders in 2024 demanding transparency from 8 pricing service providers
- EU AI Act adds compliance requirements for cross-border merchants
- New York Algorithmic Pricing Disclosure Act mandates consumer notices for personalized pricing
- Recommendation: Build audit trails and explainability into pricing models from day one

---

## 3. Assortment Optimization

### AI-Driven SKU Rationalization
- **McKinsey case study**: 36% SKU reduction with predicted 1-2% sales and gross margin growth
- **Wharton research**: Implemented recommendations produced sales increases of **5.8% (tires) and 3.6% (automotive chemicals)** — significant relative to typical 1-2% comparable store growth
- **European retailer (ThroughPut AI)**: Improved margins by up to €30M; identified 200 sporadic-demand items; €2M operating expense reduction through better allocation of top 150 SKUs; up to €10M bottom-line impact per facility

### Gartner Industry Benchmarks (via SymphonyAI)
- **2-5% average uplift in total sales**
- **5-20% overall reduction in assortment**
- **15-20% increase in product availability**

### Planogram Optimization
- AI models use demand transference modeling (what happens when you remove SKU A — where does demand shift?)
- RELEX and HIVERY use millions of data points to determine SKU-specific profitability and model demand transference
- GenAI-enhanced product attributes improve SKU rationalization precision

### Localized Assortment
- Carrefour's assortment recommendation tool delivered up to **40% additional revenue on single items** at the store level
- Key insight: Global models fail without localization (Carrefour Belgium needed adjustments for local holidays)
- Cluster stores by demographic/behavioral similarity, then optimize assortment per cluster

### Confidence Assessment
- High confidence: 2-5% sales uplift from assortment optimization is well-documented across multiple independent sources
- Medium confidence: Larger claims (40% on single items) are likely category/item specific, not portfolio-wide

---

## 4. Supply Chain Optimization

### Route Optimization
- **DHL**: AI engine analyzes 58 parameters for optimal delivery routes → **15% reduction in vehicle miles, 10% decrease in carbon emissions**
- Modern approaches: Graph neural networks for network-level optimization; Amazon's system reduced bottlenecks by **40%**
- Real-time adaptation: AI systems make autonomous routing decisions, reducing response times from days to minutes

### Inventory Management
- **Amazon**: Holding costs cut by **25%**; 76% of orders fulfilled from local regions; transit times slashed by **50%**
- **Industry average**: Early adopters report **15% logistics cost reduction** and **35% inventory level decrease**
- IoT sensors + computer vision + ML enable real-time monitoring of inventory levels, locations, and conditions
- Safety stock optimization: AI dynamically adjusts safety stock, reorder points, and procurement schedules

### Automated Replenishment
- AI-triggered restocking based on real-time sales velocity, not fixed reorder points
- Just-in-time (JIT) capabilities: Stock replenished only as needed, minimizing storage costs
- Cold-chain logistics: ~20% energy savings through real-time monitoring (Wang & Du, 2025)

### Supply Chain Market Scale
- Global AI in supply chain market: $7.15B (2024) → projected $192.51B by 2034 (39% CAGR)
- 67% of companies actively implementing AI for supply chain optimization

---

## 5. Customer Segmentation & Personalization

### RFM Models — State of the Art
- **Traditional RFM** remains the foundation but is now extended with ML
- **RFMOC models**: RFM + behavioral variables (Online engagement, Channel preference) with k-means clustering
- **Hybrid RFM + Deep Learning**: RFM features → k-means clustering → LSTM/GRU for churn prediction
  - LSTM achieved **99.7% accuracy** on Olist dataset, **99.9%** on Instacart
  - GRU achieved **99.5%** on Online Retail dataset

### Next-Best-Action
- AI-powered CLV prediction systems with real-time behavioral adaptation
- Amazon attributes **35% of revenue** to recommendation engines
- Typical AOV increase from personalization: **~10%**

### Churn Prediction — Typical Lift
- **5-10% retention improvement** → **25-95% profit increase** (research consensus)
- Shopify merchant using Klaviyo's predictive churn model: recaptured **7% of at-risk customers in 8 weeks**
- Most models achieve **85-92% precision** (Amazon Personalize benchmarks at 88%)

### Customer LTV Impact
- **Segmentation uplift**: ~€14M annually (~3% of revenue) from improved marketing efficiency (15-20% conversion improvement in targeted segments)
- **Churn prediction**: ~€15M annually (~3% of revenue) retained
- **Personalized recommendations**: ~€24M annually (~5% of revenue), with 10-30% sales uplift from personalization engines

### Industry Reality Check
- 91% of ecommerce brands say segmentation is critical to personalization
- Only **23% feel confident** in their current approach (Contentsquare, 2024)
- This gap represents a massive opportunity for well-executed implementations

---

## 6. Promotion Optimization

### Cannibalization Modeling
- Critical effects to model: **halo effects** (chips + soda), **cannibalization** (brand A discount erodes brand B), **demand pull-forward** (pantry loading)
- ML significantly increases incremental volume accuracy while reducing cannibalization miscalculations (SR Analytics, 2025)
- Traditional univariate models overpredict post-promotion periods; ML captures the characteristic fall-off

### Promotion ROI
- **Case study**: $400M trade budget optimized → $10M incremental margin, **5.4-point ROI improvement** across 1,100 SKUs in 13 countries
- **AI-powered campaigns**: 20-30% higher ROI vs. traditional methods
- **Organizations with AI**: Sales ROI improved by **10-20% on average**; leading companies achieve **1.5x higher revenue growth** over 3 years

### Markdown Optimization
- AI incorporates margins, holding costs, markdown costs, and opportunity costs
- Accounts for demand pull-forward in procurement/replenishment planning
- Reduces spoilage, markdowns, and margin erosion in perishable categories

### Industry Context
- 23% of grocery value sales come from promotions (NielsenIQ, 2025)
- 38% of long-term grocery retailer success tied to price, promotions, and rewards (Dunnhumby)
- Despite decades of investment, promotions remain one of the most unpredictable and expensive areas of CPG
- Only **one-third of AI-adopting companies** have scaled AI across pricing and promotion workflows

---

## 7. Store Location Analytics

### Geospatial ML Approaches
- **Trade area analysis**: Define customer catchment zones using demographic, foot traffic, and mobility data
- **Cannibalization prediction**: Model trade zone overlap between existing and proposed stores
- **Twin Areas / analog models**: PCA-based identification of locations similar to top performers (CARTO)
- **Gravity models + ML**: Predict store performance based on distance decay, competitive density, and demographics

### Key Platforms
- **CARTO + Google BigQuery**: Store cannibalization models, twin areas, spatial analytics in BigQuery ML
- **Esri**: Most comprehensive spatial algorithms; certified for enterprise use
- **WIGeoLocation**: Cannibalization scoring, sales forecasts
- **GrowthFactor**: Trade zone analysis, competitive saturation, analog-based forecasting

### Data Sources
- Demographic data, vehicular/foot traffic, competitor locations
- Mobile device location data for actual customer movement patterns
- Census data, income levels, household composition
- Points of interest (POI) databases

### Best Practice
- Combine predictive model + store analog for confidence in network optimization
- Some cannibalization is strategically acceptable (market defense, blocking competitors)
- The primary driver is **trade zone overlap degree** — manageable with proper spatial analysis

---

## 8. Real-Time Sales Analytics Dashboards

### Modern Retail Analytics Stack (2024-2025)

| Layer | Technologies | Purpose |
|-------|-------------|---------|
| **Data Ingestion** | Apache Kafka, Amazon Kinesis, POS event streams | Capture transactions in real-time |
| **Stream Processing** | AWS Lambda, Apache Flink, Spark Streaming | Process 4,200-7,500 TPS at peak |
| **Real-Time Data Store** | Redis, Apache Druid, ClickHouse | Sub-second query response |
| **Data Warehouse** | Snowflake, BigQuery, Redshift | Historical analysis, ML training |
| **ML/AI Layer** | Python (scikit-learn, XGBoost, PyTorch), MLflow | Demand forecasting, segmentation |
| **Visualization** | Power BI, Tableau, Looker, custom React/Vue | Dashboard delivery |
| **Real-Time Delivery** | WebSockets, pub/sub messaging | Live dashboard updates |
| **Integration** | ETL/ELT connecting ERP, CRM, POS, e-commerce | Data unification |

### Performance Benchmarks
- **56% reduction** in decision-making latency
- **47% improvement** in prediction accuracy for demand forecasting
- **285% average ROI** over 3 years
- **47% improvement** in inventory management
- **39% enhancement** in customer service response times

### Practical Recommendation for Small Team
- Use **Snowflake/BigQuery** as the warehouse (managed, scalable, SQL-native)
- **dbt** for data transformation
- **Streamlit or Evidence** for rapid dashboard prototyping (Python-native)
- **Prefect/Dagster** for orchestration
- Graduate to Power BI/Tableau for executive-facing dashboards

---

## 9. Emerging Markets: What Works Differently

### General Trade (GT) Dominance
- **Vietnam**: GT accounts for ~73% of retail (modern trade ~27%)
- **India**: 85%+ of FMCG sales flow through traditional trade (6.6M small grocers)
- **Indonesia, Philippines**: Similar GT dominance in non-urban areas
- Traditional trade still >70% of FMCG sales in rural Asia-Pacific

### What Works Differently in GT-Heavy Markets

1. **Route-to-Market Digitization** is the #1 priority (McKinsey)
   - Digital ordering platforms for traditional retailers (WhatsApp-based, mobile-first)
   - India examples: ElasticRun, ShopKirana, Udaan — digital wholesale networks
   - Proprietary tools: Nestlé Smart Order (SAP integration), P&G Retail Connect (WhatsApp + UPI)
   - India's digital-wholesale segment projected at ₹1.5 lakh crore by 2028 (35-40% CAGR)

2. **Mobile-First is Non-Negotiable**
   - 70% of consumers in emerging markets shop via smartphones
   - Social commerce: TikTok Shop ~20% of total e-commerce in SEA; triple-digit GMV growth in Vietnam, Thailand, Malaysia, Philippines
   - Digital payments ubiquitous: ~40% of Vietnamese consumers use banking apps

3. **Data Challenges Are Structural**
   - Inconsistent distributor data; some provide outlet-level info, others don't
   - Need to invest in field-force digital tools to capture sell-through data
   - McKinsey: "Companies are hard pressed to use digital capabilities to analyze and improve sales at small outlets"

4. **Localization is Critical**
   - Carrefour Belgium case: Global AI models failed without local holiday adjustments
   - BCG: "10% algorithms, 20% technology, 70% change management"
   - Assortment must reflect hyper-local tastes, not just demographic clusters

5. **Vietnam Market Specifics**
   - Retail market: $309.67B; projected 12.05% CAGR through 2029
   - E-commerce GMV projected to reach $56B by 2026 (fastest-growing in SEA)
   - Internet economy: $30B (7% of GDP)
   - Shopee dominates; TikTok Shop rising fast
   - Consumer sentiment cautious in 2024; 2.7% retail growth through September 2024

### Strategic Implications for AI/ML in GT Markets
- Build analytics that work with **sparse, inconsistent data** (not just clean ERP feeds)
- Focus on **outlet-level recommendation engines** (assortment, ordering quantities) delivered via mobile
- **Distributor/salesman-facing tools** matter more than consumer-facing AI in GT
- WhatsApp/Zalo/LINE chatbot interfaces for order placement and inventory queries
- Prioritize **route optimization for sales force** visiting thousands of small outlets

---

## 10. What Can Realistically Be Built (1 Director + AI Agents, 6-12 Months)

### The Agentic Coding Advantage

The data from Anthropic's 2026 research strongly supports ambitious scope:
- One engineer can now maintain systems that previously required entire teams
- A Google Principal Engineer replicated an entire year of team engineering work in 60 minutes with Claude Code
- Rakuten engineers completed a complex task in a 12.5M-line codebase in 7 hours with Claude Code
- 60% of organizations rank data analysis and report generation as their most impactful agentic AI application

### Recommended 6-12 Month Roadmap

#### Phase 1: Foundation (Months 1-3)
**Build with AI agents; validate with domain experts**

| Deliverable | Description | Expected Impact |
|------------|-------------|----------------|
| **Data Warehouse** | Unified data lake/warehouse on Snowflake/BigQuery. Ingest transaction data, loyalty data, supply chain data | Foundation for everything else |
| **Sales Analytics Dashboard** | Real-time KPI dashboards (Streamlit/Evidence → Power BI). Revenue, margins, inventory turns, by store/region/category | 56% faster decision-making |
| **Demand Forecasting MVP** | XGBoost/LightGBM models for top 20% of SKUs (Pareto). Weekly forecast, one region/channel initially | 15-25% forecast accuracy improvement |
| **Customer Segmentation** | RFM clustering + k-means on loyalty data. Identify high-value, at-risk, and lapsed segments | Marketing efficiency baseline |

#### Phase 2: Optimization (Months 4-6)
**Scale what works; add optimization layers**

| Deliverable | Description | Expected Impact |
|------------|-------------|----------------|
| **Promotion Optimization** | Cannibalization modeling for top categories. Promo ROI measurement framework | 10-20% improvement in promo ROI |
| **Assortment Optimization** | SKU rationalization for bottom-performing 20%. Demand transference modeling | 2-5% sales uplift, 5-20% SKU reduction |
| **Churn Prediction** | ML model on loyalty data to flag at-risk customers. Automated trigger campaigns | 5-10% retention improvement |
| **Automated Replenishment** | Rules-based + ML hybrid for top categories. Alert system for stockout risk | 10-20% inventory cost reduction |

#### Phase 3: Advanced (Months 7-12)
**Move to real-time; add pricing and location intelligence**

| Deliverable | Description | Expected Impact |
|------------|-------------|----------------|
| **Dynamic Pricing** | Price elasticity models for key categories. Rule-constrained optimization engine | 2-5% margin uplift |
| **Location Analytics** | Trade area analysis for new store decisions. Cannibalization risk scoring for network | Better capital allocation |
| **Next-Best-Action Engine** | Personalized offers based on segmentation + purchase history. Multi-channel delivery (app, SMS, email) | 3-5% revenue uplift |
| **GT Route Optimization** | Salesman route optimization for traditional trade visits. Mobile-first interface | 15% reduction in field cost |

### Technology Stack Recommendation

```
Data Layer:     Snowflake or BigQuery (warehouse) + dbt (transforms)
ML Platform:    Python + scikit-learn + XGBoost + PyTorch
                MLflow for experiment tracking
                Feature store (Feast or custom)
Orchestration:  Prefect or Dagster
Dashboards:     Streamlit (rapid proto) → Power BI (executive)
APIs:           FastAPI for serving ML models
Infrastructure: Cloud-native (GCP or AWS)
Development:    Claude Code for agentic development
                GitHub Copilot for pair programming
CI/CD:          GitHub Actions
```

### What's Realistic vs. Aspirational

| Category | Realistic (6-12 months) | Aspirational (needs more time/team) |
|----------|------------------------|-------------------------------------|
| Demand Forecasting | Top 20% SKUs, weekly, 15-25% improvement | All SKUs, daily, 30%+ improvement |
| Pricing | Elasticity models, rule-based optimization | Real-time RL-based dynamic pricing |
| Segmentation | RFM + clustering, 4-6 segments | Real-time adaptive CLV prediction |
| Dashboards | Core KPIs, daily refresh | Real-time streaming, sub-second |
| Promotion | ROI measurement, basic cannibalization | Full portfolio optimization with halo effects |
| Supply Chain | Alert-based replenishment | Autonomous multi-echelon optimization |
| Location | Trade area analysis, scoring | Full gravity models with foot traffic |

### Critical Success Factors

1. **Data quality is existential**: 85% of ML projects fail due to poor data quality. Spend 40% of Phase 1 on data cleaning and unification.

2. **Start narrow, prove value, scale**: One category, one region, one channel. McKinsey: "Over 80% of firms report EBIT impact isn't material right away."

3. **Change management is 70% of the effort** (BCG): The best model is worthless if planners/merchants don't trust or use it.

4. **Use managed services**: Don't build infrastructure from scratch. Snowflake, BigQuery, MLflow Cloud reduce ops burden.

5. **Agentic development multiplier**: Claude Code + multi-agent workflows can compress 3-6 months of traditional development into weeks for well-specified tasks. But architecture decisions, data modeling, and stakeholder alignment still require human judgment.

---

## Key Sources & References

### Consulting Reports
- [McKinsey: Fortune or Fiction — Real Value of Digital and AI in CPG](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/fortune-or-fiction-the-real-value-of-a-digital-and-ai-transformation-in-cpg)
- [McKinsey: From Blueprint to Breakthrough — AI and Automation in Consumer Enterprise](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/from-blueprint-to-breakthrough-how-ai-and-automation-can-transform-the-consumer-enterprise)
- [McKinsey: B2B Ecosystem Disruption in Emerging Asia](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/staying-ahead-of-the-b2b-ecosystem-disruption-in-emerging-asia)
- [McKinsey: New Model for Consumer Goods](https://www.mckinsey.com/industries/consumer-packaged-goods/our-insights/the-new-model-for-consumer-goods)
- [BCG: Are You Generating Value from AI — The Widening Gap](https://www.bcg.com/publications/2025/are-you-generating-value-from-ai-the-widening-gap)
- [BCG: Cracking the AI Code in CPG](https://www.bcg.com/publications/2020/cracking-artificial-intelligence-code-in-cpg)
- [BCG: How Consumer Goods Companies Win in Turbulent Times](https://www.bcg.com/publications/2024/how-consumer-goods-companies-win-in-turbulent-times)
- [BCG: How AI Agents Are Transforming Consumer Goods](https://www.bcg.com/publications/2025/agentic-ai-redefines-consumer-journeys)

### Retail Case Studies
- [Walmart AI Case Studies — DigitalDefynd](https://digitaldefynd.com/IQ/walmart-using-ai-case-studies/)
- [Walmart Scaling AI in Supply Chain — Supply Chain Dive](https://www.supplychaindive.com/news/4-walmart-supply-chain-ai-uses/760891/)
- [Carrefour ML for Promotional Forecasting — Horizons by Carrefour](https://horizons.carrefour.com/data/data-driven-forecasting-to-avoid-product-shortage)
- [Carrefour AI Demand Forecasting — Supply Chain Dive](https://www.supplychaindive.com/news/Carrefour-grocery-AI-demand-forecasting/546188/)
- [Carrefour Google Data Lab with Artefact](https://www.artefact.com/cases/carrefour-google-data-lab-using-ai-to-drive-value-in-store/)
- [Machine Learning in Retail: Walmart & Target Case Studies](https://www.articsledge.com/post/machine-learning-retail-case-studies)
- [Amazon Walmart AI Agents: Reverse-Engineering Logistics Strategies](https://debales.ai/blog/amazon-walmart-ai-agents-reverse-engineering-logistics-strategies-2025)

### Dynamic Pricing
- [Dynamic Pricing Algorithms in Retail — Competera](https://competera.ai/resources/articles/dynamic-pricing-algorithm)
- [ML Algorithms for Dynamic Pricing — SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5228515)
- [Dynamic Pricing in Retail — Tredence](https://www.tredence.com/blog/unlocking-dynamic-pricing-a-comprehensive-guide-to-realtime-market-adjustments)

### Assortment & SKU Optimization
- [SKU Rationalization Case Study — ThroughPut](https://throughput.world/blog/case-study-retail-sku-rationalization/)
- [Assortment Optimization — SymphonyAI](https://www.symphonyai.com/retail-cpg/assortment-optimization/)
- [SKU Rationalization with AI — HIVERY](https://www.hivery.com/resources/category/blog/sku-rationalization--how-ai-can-accelerate-them/)
- [Wharton: Algorithm for Retail Assortment Optimization](https://faculty.wharton.upenn.edu/wp-content/uploads/2012/07/Demand-estimation---assortment-optimization.pdf)

### Supply Chain
- [FMCG Automation Playbook — Capably AI](https://www.capably.ai/resources/ai-in-fmcg-automation)
- [AI-Driven Supply Chain Optimization — Rezolve](https://rezolve.com/blogs/ai-driven-supply-chain-optimization/)
- [AI in Supply Chain — HBLAB](https://hblabgroup.com/ai-in-supply-chain/)

### Customer Analytics
- [Hybrid RFM + Deep Learning for Churn — ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0957417425020846)
- [AI in CRM: Personalization, Segmentation, Churn — ACM](https://dl.acm.org/doi/10.1145/3691422.3691474)
- [Customer Churn Prediction: Systematic Review — MDPI](https://www.mdpi.com/2504-4990/7/3/105)

### Promotion Optimization
- [Trade Promotion Optimization — Tredence](https://www.tredence.com/blog/trade-promotion-optimization)
- [AI in Consumer Goods Promotions — Oliver Wyman](https://www.oliverwyman.com/our-expertise/insights/2024/oct/how-ai-can-enhance-consumer-goods-strategies.html)
- [Trade Promotion Reinvention with AI — Synovia Digital](https://synoviadigital.com/insights/trade-promotion-reinvention-how-ai-is-transforming-promo-roi-in-cpg/)

### Location Analytics
- [Geospatial Analytics for Retailers — CARTO + BigQuery (Google Cloud)](https://cloud.google.com/blog/topics/retail/geospatial-analytics-for-retailers-with-carto-and-bigquery)
- [Retail Location Analysis Guide 2025 — GrowthFactor](https://www.growthfactor.ai/resources/retail-location-analysis-guide-2025-trade-area-analysis-best-practices)
- [Location Cannibalization in Retail — Buxton](https://www.buxtonco.com/blog/how-to-avoid-location-cannibalization-in-retail-through-site-selection-analytics)

### Emerging Markets
- [Bain: Southeast Asia Consumer Products Report 2025](https://www.bain.com/about/media-center/press-releases/sea/SEA-consumer-products-report-2025/)
- [Vietnam's FMCG Companies Adapt — Masan Group](https://www.masangroup.com/news/masan-news/Vietnam-FMCG-Companies-Adapt-to-Market-Volatility.html)
- [General Trade Digitization in FMCG — GrowthJockey](https://www.growthjockey.com/blogs/digitised-general-trade-reshaping-fmcg-sales)
- [KPMG: Seamless Commerce in Asia Pacific](https://kpmg.com/xx/en/our-insights/operations/navigating-the-future-of-seamless-commerce-in-asia-pacific.html)

### Agentic Coding & Development
- [Claude Code is the Inflection Point — SemiAnalysis](https://newsletter.semianalysis.com/p/claude-code-is-the-inflection-point)
- [Anthropic: Building Effective AI Agents](https://www.anthropic.com/research/building-effective-agents)
- [Anthropic: 2026 Agentic Coding Trends Report](https://resources.anthropic.com/hubfs/2026%20Agentic%20Coding%20Trends%20Report.pdf)
- [Eight Trends Defining How Software Gets Built in 2026 — Claude Blog](https://claude.com/blog/eight-trends-defining-how-software-gets-built-in-2026)
- [BGL: Claude Agent SDK + Amazon Bedrock for BI](https://aws.amazon.com/blogs/machine-learning/democratizing-business-intelligence-bgls-journey-with-claude-agent-sdk-and-amazon-bedrock-agentcore/)
- [Shopify: AI in Retail Implementation Guide](https://www.shopify.com/enterprise/blog/ai-in-retail)

### Analytics & Dashboards
- [Retail Analytics Dashboards 2025 — DataBrain](https://www.usedatabrain.com/blog/retail-analytics-dashboards)
- [Real-Time Sales Analytics with Redis — AWS](https://aws.amazon.com/blogs/database/building-a-real-time-sales-analytics-dashboard-with-amazon-elasticache-for-redis/)

---

*Research compiled February 2026. All figures cited from publicly available sources. Confidence levels noted where applicable. Business impact ranges reflect cross-source consensus rather than single-source claims.*
