/**
 * Output Formatter
 * Formats and saves the strategy in various formats
 */
import type { CliArgs } from './main.js';
import type { AdStrategy } from './strategy-generator.js';
export declare class OutputFormatter {
    private strategy;
    private args;
    constructor(strategy: AdStrategy, args: CliArgs);
    save(): Promise<string>;
    private toJSON;
    private toMarkdown;
    private getTierName;
    private formatBudgetPlans;
    private formatGoogleCampaigns;
    private formatKeywords;
    private formatRSA;
    private formatMetaCampaigns;
    private formatAudiences;
    private formatCreatives;
    private formatMetaCopy;
    private formatBudgetPlan;
    private formatWeek;
}
