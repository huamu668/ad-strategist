/**
 * Keyword Researcher
 * Generates keyword recommendations with match types and CPC estimates
 */
import type { WebsiteInfo } from './website-analyzer.js';
export interface KeywordData {
    keyword: string;
    matchType: 'Exact' | 'Phrase' | 'Broad';
    estimatedCpc: number;
    searchIntent: 'high' | 'medium' | 'low';
    priority: 'high' | 'medium' | 'low';
    theme: string;
}
export declare class KeywordResearcher {
    research(websiteInfo: WebsiteInfo, industryHint?: string): Promise<KeywordData[]>;
    private generateBaseKeywords;
    private expandKeywords;
    private enrichKeywords;
}
