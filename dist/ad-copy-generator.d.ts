/**
 * Ad Copy Generator
 * Creates Google RSA and Meta ad copy based on website info and keywords
 */
import type { WebsiteInfo } from './website-analyzer.js';
import type { KeywordData } from './keyword-researcher.js';
export interface GoogleRSA {
    headlines: string[];
    descriptions: string[];
    paths: [string, string];
    finalUrl: string;
}
export interface MetaAdCopy {
    angle: string;
    primaryText: string;
    headline: string;
    description: string;
    cta: string;
}
export interface AdCopySet {
    google: GoogleRSA[];
    meta: MetaAdCopy[];
}
export declare class AdCopyGenerator {
    generate(websiteInfo: WebsiteInfo, keywords: KeywordData[]): AdCopySet;
    private generateGoogleRSA;
    private createHeadlines;
    private createDescriptions;
    private createPaths;
    private sanitizePath;
    private ensureHeadlineCount;
    private ensureDescriptionCount;
    private generateMetaCopy;
    private createMetaAdCopy;
    private truncate;
}
