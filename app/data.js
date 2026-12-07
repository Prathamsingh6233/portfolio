// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Pratham Singh',
  role: 'Performance Marketing Specialist',
  focus: 'D2C & B2B',
  email: 'singhpratham623@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pratham-singh-b40b33265',
  linkedinLabel: 'linkedin.com/in/pratham-singh-b40b33265',
  summary:
    'Performance marketer driving D2C growth and B2B lead generation through data-driven strategy and relentless campaign optimisation. I plan, test and scale paid media on Meta and Google, then wire the results into CRM so every rupee can be traced to a lead, a deal or a sale.',
  award: 'Rising Star Award 2025',
};

// Headline results, each taken directly from the resume.
export const impact = [
  { value: 4.2, decimals: 1, suffix: 'x', label: 'ROAS reached', note: 'up from 2.2x · Cloud Science Labs' },
  { value: 45, suffix: '%', label: 'High-intent lead relevance', note: 'up from 8% · Zealmax' },
  { value: 32, prefix: '+', suffix: '%', label: 'Campaign conversion rate', note: 'retargeting + GA4/CRM journeys' },
  { value: 20, prefix: '−', suffix: '%', label: 'Cost per lead', note: 'segmentation + creative A/B tests' },
];

// "Dashboard" cards: before vs after for each result.
export const cases = [
  {
    id: 'roas',
    company: 'Cloud Science Labs',
    platform: 'Meta Ads · Google Ads',
    metric: 'ROAS',
    title: 'Nearly doubled return on ad spend',
    before: 2.2,
    after: 4.2,
    unit: 'x',
    delta: '+91%',
    good: 'up',
    how: 'Advanced audience segmentation, ABO/CBO budget allocation and bidding strategy, then scaling the winning creative and copy variants from structured A/B tests.',
  },
  {
    id: 'lead',
    company: 'Zealmax Innovations',
    platform: 'Zoho CRM · International B2B',
    metric: 'High-intent lead relevance',
    title: 'From 8% to 45% qualified intent',
    before: 8,
    after: 45,
    unit: '%',
    delta: '5.6× more',
    good: 'up',
    how: 'Rebuilt B2B targeting and the lead-qualification workflow in Zoho CRM, so sales spent time on buyers with real intent for international outreach.',
  },
  {
    id: 'cpl',
    company: 'Zealmax Innovations',
    platform: 'Meta Ads · Google Ads',
    metric: 'Cost per lead',
    title: 'Cut cost per lead by a fifth',
    before: 100,
    after: 80,
    unit: '',
    indexed: true,
    delta: '−20%',
    good: 'down',
    how: 'Rigorous audience segmentation, creative A/B testing and multi-stage retargeting, with monthly budgets reallocated toward what converted.',
  },
  {
    id: 'cvr',
    company: 'Cloud Science Labs',
    platform: 'GA4 · CRM integrations',
    metric: 'Conversion rate',
    title: 'Lifted conversions across the funnel',
    before: 100,
    after: 132,
    unit: '',
    indexed: true,
    delta: '+32%',
    good: 'up',
    how: 'Streamlined retargeting funnels and cross-channel user journeys using GA4 and CRM integrations, closing the gaps where users dropped off.',
  },
];

export const experience = [
  {
    company: 'Zealmax Innovations Pvt. Ltd.',
    role: 'Performance Marketing Executive',
    period: 'Aug 2026 – Present',
    current: true,
    points: [
      'Direct and scale paid marketing across Meta and Google Ads, optimising monthly ad budgets to drive growth.',
      'Drove cost per lead down 20% through audience segmentation, creative A/B testing and multi-stage retargeting.',
      'Overhauled B2B targeting and qualification in Zoho CRM, lifting high-intent lead relevance from 8% to 45% for international outreach.',
      'Run end-to-end lead lifecycle management in Zoho CRM, with automated follow-up workflows that speed up conversions.',
      'Analyse cross-channel campaign and conversion data to refine lead quality and overall marketing efficiency.',
      'Execute email campaigns and manage industry expos and events for brand visibility and international business development.',
    ],
  },
  {
    company: 'Cloud Science Labs Pvt. Ltd.',
    role: 'Marketing Analyst',
    period: 'Dec 2024 – Jul 2026',
    points: [
      'Scaled ROAS from 2.2x to 4.2x on Meta and Google Ads with advanced audience segmentation.',
      'Increased overall campaign conversion rate by 32% by streamlining retargeting funnels and cross-channel journeys with GA4 and CRM integrations.',
      'Managed ABO/CBO budget allocation and bidding, refining targeting and placements to improve CTR, CPC, CPL and CPA.',
      'Ran A/B tests across creatives, copy and audiences, scaling winning variations to boost ROI.',
      'Built Salesforce Marketing Cloud customer journeys across AMER and EMEA as scalable automation workflows.',
    ],
  },
];

export const skills = [
  { group: 'Paid media', items: ['Meta Ads', 'Google Ads', 'Campaign setup & optimisation', 'Audience targeting', 'Retargeting', 'A/B testing'] },
  { group: 'Measurement', items: ['GA4', 'Google Tag Manager', 'Conversion tracking', 'KPI monitoring', 'Campaign reporting'] },
  { group: 'B2B & CRM', items: ['B2B lead generation', 'Lead qualification', 'Lead-to-sales workflow', 'CRM automation'] },
  { group: 'Analytics & platforms', items: ['Zoho CRM', 'HubSpot', 'Odoo', 'Power BI', 'SQL', 'Salesforce Marketing Cloud'] },
];

export const metrics = ['ROAS', 'CPL', 'CPA', 'CAC', 'CTR', 'CPC', 'CPM', 'Conversion rate', 'ROI'];

export const projects = [
  {
    name: 'Lead management & workflow automation',
    tool: 'Zoho CRM',
    points: [
      'Implemented workflows and automation for efficient lead capture, tracking and management for the sales team.',
      'Automated lead assignment and follow-ups to improve lead handling, sales coordination and conversion efficiency.',
    ],
  },
  {
    name: 'Customer journeys & marketing automation',
    tool: 'Salesforce Marketing Cloud',
    points: [
      'Developed advanced customer journeys across AMER and EMEA to deepen customer engagement.',
      'Built scalable automation workflows supporting cross-functional stakeholders and faster campaign execution.',
    ],
  },
];

export const education = [
  { title: 'Bachelor of Business Administration (BBA)', place: 'Rashtrasant Tukadoji Maharaj Nagpur University' },
  { title: 'Higher Secondary Education', place: 'Saraswat Jr. College, Saoner, Nagpur' },
];

export const certifications = ['Google Analytics Certification', 'Business Analysis Certification', 'MySQL Diploma Certification'];
