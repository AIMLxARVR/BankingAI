
import React from 'react';
import { ComparisonRow, RegulatoryFramework, RoadmapPhase } from './types';

export interface StrategicSolution {
  title: string;
  whyHow: string;
  lbflAlignment: string;
  pblAlignment: string;
  cruciality: string;
  businessImpact: string;
  xaiDetails?: string;
}

export interface GanttTask {
  task: string;
  start: number; // Month index
  duration: number; // Months
  phase: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const GANTT_DATA: GanttTask[] = [
  { task: "Private Cloud & Infra", start: 0, duration: 12, phase: "Phase 1" },
  { task: "RIA Compliance Oracle", start: 4, duration: 14, phase: "Phase 1" },
  { task: "e-KYC & Core Integration", start: 6, duration: 9, phase: "Phase 1" },
  { task: "AI Credit Scoring (XAI)", start: 12, duration: 12, phase: "Phase 2" },
  { task: "Digital Wallets & Cards", start: 15, duration: 13, phase: "Phase 2" },
  { task: "Fraud AI & AML Hub", start: 18, duration: 12, phase: "Phase 2" },
  { task: "Open API & Ecosystem", start: 24, duration: 12, phase: "Phase 3" },
  { task: "Predictive Analytics", start: 28, duration: 8, phase: "Phase 3" }
];

export const PROPOSED_SOLUTIONS_DETAILED: StrategicSolution[] = [
  {
    title: "Regulatory Intelligent Assistant (RIA)",
    whyHow: "Utilizes a private-cloud LLM to ingest BB/BFIU circulars and map them to internal bank policies using RAG.",
    lbflAlignment: "Ensures the NBFI model stays ahead of SME-specific regulatory shifts and refinancing scheme rules.",
    pblAlignment: "Manages complex core-banking mandates, RTGS compliance, and Shariah-specific central bank rulings.",
    cruciality: "Essential for avoiding catastrophic regulatory penalties and maintaining institutional 'Good Standing'.",
    businessImpact: "90% reduction in compliance overhead and 100% audit accuracy."
  },
  {
    title: "Inconsistency-Aware Document OCR Parser",
    whyHow: "Advanced computer vision that cross-references NID, Trade License, and Utility data to find data conflict points.",
    lbflAlignment: "Critical for verifying CMSME documents where forgery or naming variants are common in rural segments.",
    pblAlignment: "Speeds up Corporate signatory verification and trade finance document review (LC/BG).",
    cruciality: "The primary defense against identity theft and document-level fraud during remote onboarding.",
    businessImpact: "Onboarding drop-off reduced by 40%; Fraud attempts detected at source increased by 300%."
  },
  {
    title: "AI Reasoning & Insights Dashboard",
    whyHow: "Explainable AI (XAI) that presents Board-level BI with text-based reasoning for every risk-flag generated.",
    lbflAlignment: "Provides deep reasoning on SME sector defaults and yield forecasting for regional clusters.",
    pblAlignment: "Analyzes corporate exposure and liquidity gaps with reasoning based on global SWIFT flow trends.",
    cruciality: "Shifts the bank from 'Reporting' to 'Deciding' by making AI logic transparent to human executives.",
    businessImpact: "NPL reduction by 18% through early-warning reasoning-based interventions.",
    xaiDetails: "XAI translates complex algorithmic outputs into human-auditable logic. We utilize SHAP (SHapley Additive exPlanations) to quantify 'Feature Importance' (identifying which variables most influenced a risk score) and 'Counterfactual Explanations' (demonstrating what specific changes would alter a decision). This transparency transforms AI from a 'black box' into a justifiable strategic tool for Board-level risk oversight."
  },
  {
    title: "Fraud Detection & AML AI",
    whyHow: "Real-time streaming analytics engine that monitors transaction velocity and network graph relationships.",
    lbflAlignment: "Identifies 'Mule' wallet chains and rapid cash-out behaviors in micro-lending segments.",
    pblAlignment: "Detects 'Smurfing' in large corporate transfers and suspicious Trade Finance shell-company clusters.",
    cruciality: "Mandatory for BFIU compliance and protecting the institution's capital from money laundering.",
    businessImpact: "Immediate detection of 95% of suspicious transactions before final settlement."
  }
];

export const TRANSFORMATION_SCOPE: ComparisonRow[] = [
  {
    category: "Digital Onboarding & e-KYC",
    lbfl: "Simplified e-KYC for CMSME & Retail. Focus on credit-driven data enrichment.",
    pbl: "Full bio-metric e-KYC (NID integration). High-volume retail & corporate onboarding workflows."
  },
  {
    category: "Digital Lending",
    lbfl: "End-to-end CMSME loan management. Automated risk-based pricing for credit cards.",
    pbl: "Multi-product SME, Retail, and Corporate facility management with Shariah overlays."
  }
];

export const REGULATORY_ALIGNMENT: RegulatoryFramework[] = [
  {
    title: "e-KYC Guidelines",
    reference: "Bangladesh Bank PSD Circular 01/2020",
    applicability: "Mandatory for all digital onboarding paths for both institutions."
  }
];

export const ROADMAP: RoadmapPhase[] = [
  {
    id: "phase1",
    title: "Foundation & Compliance",
    timeline: "Year 1",
    objectives: ["On-prem private cloud initialization", "Unified e-KYC engine", "CBS integration"]
  }
];

export const GLOSSARY_DATA: GlossaryTerm[] = [
  { term: "BB (Bangladesh Bank)", definition: "The central bank of Bangladesh, the primary regulator for all banking and financial institutions." },
  { term: "BFIU (Bangladesh Financial Intelligence Unit)", definition: "The national agency responsible for analyzing suspicious transaction reports and combating money laundering/terrorism financing." },
  { term: "e-KYC (Electronic Know Your Customer)", definition: "A digital process for identifying and verifying the identity of clients, removing the need for physical paperwork." },
  { term: "NPSB (National Payment Switch Bangladesh)", definition: "Electronic platform achieving interoperability among scheduled banks for card, SMS, and account-based transactions." },
  { term: "RTGS (Real Time Gross Settlement)", definition: "A continuous settlement system for high-value interbank fund transfers, facilitating instantaneous settlements." },
  { term: "BEFTN (Bangladesh Electronic Funds Transfer Network)", definition: "A system facilitating the batch-mode transmission of payments between participating banks." },
  { term: "NPL (Non-Performing Loan)", definition: "A classification for loans that are in default or close to being in default, impacting institutional asset quality." },
  { term: "CMSME (Cottage, Micro, Small and Medium Enterprise)", definition: "A vital economic sector comprising small-scale businesses that are primary targets for digital credit initiatives." },
  { term: "XAI (Explainable AI)", definition: "Artificial Intelligence designed to describe its internal logic and decision-making processes in human-understandable terms." },
  { term: "POL (Payment Orchestration Layer)", definition: "An intelligent routing hub that dynamically selects the best payment rail based on cost, speed, and reliability." }
];
