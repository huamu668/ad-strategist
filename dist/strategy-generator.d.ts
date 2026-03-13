/**
 * Strategy Generator Core
 * Orchestrates the entire strategy generation process
 */
import type { CliArgs } from './main.js';
import { type WebsiteInfo } from './website-analyzer.js';
import { type KeywordData } from './keyword-researcher.js';
import { type GoogleRSA } from './ad-copy-generator.js';
import type { MetaAdCopy } from './ad-copy-generator.js';
import { type BudgetPlan } from './budget-planner.js';
export interface IndustryBenchmark {
    avgCpc: number;
    avgCtr: string;
    avgCpm: string;
    competition: 'low' | 'medium' | 'high';
}
export interface GoogleAdsStrategy {
    campaigns: Campaign[];
    keywords: KeywordData[];
    negativeKeywords: string[];
    adCopy: GoogleRSA[];
}
export interface Campaign {
    name: string;
    type: string;
    priority: 'high' | 'medium' | 'low';
    goal: string;
    budgetSplit: number;
    targeting: string;
}
export interface MetaAdsStrategy {
    campaigns: MetaCampaign[];
    audiences: Audience[];
    creatives: Creative[];
    adCopy: MetaAdCopy[];
}
export interface MetaCampaign {
    name: string;
    objective: string;
    audience: string;
    placement: string;
    budgetPercent: number;
}
export interface Audience {
    name: string;
    type: 'interest' | 'behavior' | 'demographic' | 'custom' | 'lookalike';
    targeting: string[];
}
export interface Creative {
    format: string;
    style: string;
    dimensions: string;
    recommendations: string[];
}
export interface OptimizationTask {
    week: number;
    days: string;
    tasks: string[];
    metrics: string[];
}
export interface AdStrategy {
    websiteInfo: WebsiteInfo;
    industryBenchmark: IndustryBenchmark;
    googleAds: GoogleAdsStrategy;
    metaAds: MetaAdsStrategy;
    budgetPlans: BudgetPlan[];
    optimizationRoadmap: OptimizationTask[];
    generatedAt: string;
    args: CliArgs;
}
export declare class StrategyGenerator {
    private args;
    private websiteAnalyzer;
    private keywordResearcher;
    private adCopyGenerator;
    private budgetPlanner;
    constructor(args: CliArgs);
    generate(): Promise<AdStrategy>;
    private getIndustryBenchmark;
    private createGoogleCampaigns;
    private generateNegativeKeywords;
    private generateMetaStrategy;
    private createOptimizationRoadmap;
}
