/**
 * Budget Planner
 * Creates tiered budget plans based on industry benchmarks
 */
import type { IndustryBenchmark } from './strategy-generator.js';
export interface BudgetPlan {
    tier: 'conservative' | 'moderate' | 'aggressive';
    tierName: string;
    dailyBudget: number;
    monthlyBudget: number;
    expectedClicks: number;
    expectedConversions: number;
    estimatedCpa: number;
    recommendedRoas: string;
    allocation: Allocation[];
    notes: string[];
}
export interface Allocation {
    channel: string;
    campaign: string;
    dailyBudget: number;
    percentage: number;
}
export declare class BudgetPlanner {
    createPlans(benchmark: IndustryBenchmark, preferredTier?: 'conservative' | 'moderate' | 'aggressive'): BudgetPlan[];
    private createConservativePlan;
    private createModeratePlan;
    private createAggressivePlan;
}
