/**
 * Website Analyzer
 * Extracts business information from website content
 */
export interface WebsiteInfo {
    url: string;
    domain: string;
    companyName: string;
    description: string;
    category: string;
    products: string[];
    targetAudience?: {
        description: string;
        interests: string[];
    };
    tone: 'professional' | 'casual' | 'playful' | 'luxury' | 'technical';
    locations?: string[];
}
export declare class WebsiteAnalyzer {
    analyze(url: string): Promise<WebsiteInfo>;
    private extractCompanyName;
    detectCategory(content: string): string;
}
