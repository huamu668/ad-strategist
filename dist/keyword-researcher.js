/**
 * Keyword Researcher
 * Generates keyword recommendations with match types and CPC estimates
 */
export class KeywordResearcher {
    async research(websiteInfo, industryHint) {
        const category = industryHint || websiteInfo.category;
        // Generate base keywords from products/services
        const baseKeywords = this.generateBaseKeywords(websiteInfo);
        // Expand with category-specific keywords
        const expandedKeywords = this.expandKeywords(baseKeywords, category);
        // Add match types and CPC estimates
        return this.enrichKeywords(expandedKeywords, category);
    }
    generateBaseKeywords(websiteInfo) {
        const keywords = [];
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
    expandKeywords(baseKeywords, category) {
        const expansions = {
            'ecommerce': ['buy', 'online', 'shop', 'price', 'discount', 'best', 'cheap', 'free shipping'],
            'saas': ['software', 'platform', 'solution', 'pricing', 'trial', 'demo', 'best', 'top'],
            'finance': ['services', 'rates', 'best', 'online', 'near me', 'application'],
            'healthcare': ['services', 'clinic', 'near me', 'appointment', 'specialist'],
            'education': ['courses', 'online', 'certification', 'training', 'best', 'learn'],
            'default': ['buy', 'online', 'best', 'price', 'services']
        };
        const modifiers = expansions[category] || expansions['default'];
        const expanded = [];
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
    enrichKeywords(keywords, category) {
        const baseCpc = {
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
            let matchType = 'Broad';
            if (kw.keyword.split(' ').length >= 3) {
                matchType = 'Phrase';
            }
            if (kw.theme === '核心词' || kw.keyword.includes('buy') || kw.keyword.includes('购买')) {
                matchType = 'Exact';
            }
            // Estimate CPC based on intent
            let cpcMultiplier = 1.0;
            let intent = 'medium';
            if (kw.keyword.includes('buy') || kw.keyword.includes('购买') || kw.keyword.includes('price')) {
                cpcMultiplier = 1.5;
                intent = 'high';
            }
            else if (kw.keyword.includes('best') || kw.keyword.includes('top')) {
                cpcMultiplier = 1.3;
                intent = 'high';
            }
            else if (kw.theme === '核心词') {
                cpcMultiplier = 1.2;
                intent = 'high';
            }
            // Priority based on intent and position
            let priority = 'medium';
            if (intent === 'high' && index < 10) {
                priority = 'high';
            }
            else if (kw.keyword.includes('free') || kw.keyword.includes('cheap')) {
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
