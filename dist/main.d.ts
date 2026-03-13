/**
 * AdStrategist - Main Entry Point
 * AI-powered advertising strategy generator
 */
export interface CliArgs {
    url: string;
    industry?: string;
    budgetTier: 'conservative' | 'moderate' | 'aggressive';
    output: 'markdown' | 'json' | 'docx';
    lang: 'zh' | 'en';
}
