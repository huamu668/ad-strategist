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

export class KeywordResearcher {
  async research(websiteInfo: WebsiteInfo, industryHint?: string): Promise<KeywordData[]> {
    const category = industryHint || websiteInfo.category;

    // Generate base keywords from products/services
    const baseKeywords = this.generateBaseKeywords(websiteInfo);

    // Expand with category-specific keywords
    const expandedKeywords = this.expandKeywords(baseKeywords, category);

    // Add match types and CPC estimates
    return this.enrichKeywords(expandedKeywords, category);
  }

  private generateBaseKeywords(websiteInfo: WebsiteInfo): string[] {
    const keywords: string[] = [];

    // Brand keywords
    keywords.push(websiteInfo.companyName);

    // Product keywords
    websiteInfo.products.forEach(product => {
      keywords.push(product);
      keywords.push(`${product}购买`);
      keywords.push(`最佳${product}`);
      keywords.push(`${product}推荐`);
    });

    return keywords;
  }

  private expandKeywords(baseKeywords: string[], category: string): Array<{keyword: string, theme: string}> {
    const expansions: Record<string, string[]> = {
      'ecommerce': ['buy', 'online', 'shop', 'price', 'discount', 'best', 'cheap', 'free shipping'],
      'saas': ['software', 'platform', 'solution', 'pricing', 'trial', 'demo', 'best', 'top'],
      'finance': ['services', 'rates', 'best', 'online', 'near me', 'application'],
      'healthcare': ['services', 'clinic', 'near me', 'appointment', 'specialist'],
      'education': ['courses', 'online', 'certification', 'training', 'best', 'learn'],
      'default': ['buy', 'online', 'best', 'price', 'services']
    };

    const modifiers = expansions[category] || expansions['default'];
    const expanded: Array<{keyword: string, theme: string}> = [];

    baseKeywords.forEach(base => {
      // Core keyword
      expanded.push({ keyword: base, theme: '核心词' });

      // Modified keywords
      modifiers.forEach(mod => {
        expanded.push({ keyword: `${base} ${mod}`, theme: '长尾词' });
      });
    });

    return expanded;
  }

  private enrichKeywords(
    keywords: Array<{keyword: string, theme: string}>,
    category: string
  ): KeywordData[] {
    const baseCpc: Record<string, number> = {
      'ecommerce': 0.88,
      'saas': 4.50,
      'finance': 8.50,
      'healthcare': 3.20,
      'education': 2.80,
      'default': 2.00
    };

    const cpcBase = baseCpc[category] || baseCpc['default'];

    return keywords.map((kw, index) => {
      // Determine match type based on keyword length and specificity
      let matchType: KeywordData['matchType'] = 'Broad';
      if (kw.keyword.split(' ').length >= 3) {
        matchType = 'Phrase';
      }
      if (kw.theme === '核心词' || kw.keyword.includes('buy') || kw.keyword.includes('购买')) {
        matchType = 'Exact';
      }

      // Estimate CPC based on intent
      let cpcMultiplier = 1.0;
      let intent: KeywordData['searchIntent'] = 'medium';

      if (kw.keyword.includes('buy') || kw.keyword.includes('购买') || kw.keyword.includes('price')) {
        cpcMultiplier = 1.5;
        intent = 'high';
      } else if (kw.keyword.includes('best') || kw.keyword.includes('top')) {
        cpcMultiplier = 1.3;
        intent = 'high';
      } else if (kw.theme === '核心词') {
        cpcMultiplier = 1.2;
        intent = 'high';
      }

      // Priority based on intent and position
      let priority: KeywordData['priority'] = 'medium';
      if (intent === 'high' && index < 10) {
        priority = 'high';
      } else if (kw.keyword.includes('free') || kw.keyword.includes('cheap')) {
        priority = 'low';
      }

      return {
        keyword: kw.keyword,
        matchType,
        estimatedCpc: Math.round(cpcBase * cpcMultiplier * 100) / 100,
        searchIntent: intent,
        priority,
        theme: kw.theme
      };
    }).slice(0, 30); // Limit to 30 keywords
  }
}
