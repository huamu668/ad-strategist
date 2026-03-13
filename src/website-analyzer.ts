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

export class WebsiteAnalyzer {
  async analyze(url: string): Promise<WebsiteInfo> {
    const domain = new URL(url).hostname.replace('www.', '');

    // For the skill implementation, we'll return a structured template
    // In production, this would use WebFetch to scrape and analyze
    return {
      url,
      domain,
      companyName: this.extractCompanyName(domain),
      description: '',
      category: 'default',
      products: [],
      targetAudience: {
        description: '',
        interests: []
      },
      tone: 'professional'
    };
  }

  private extractCompanyName(domain: string): string {
    return domain
      .split('.')[0]
      .replace(/-/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  }

  detectCategory(content: string): string {
    const categoryKeywords: Record<string, string[]> = {
      'ecommerce': ['shop', 'store', 'buy', 'cart', 'checkout', 'product', 'shipping'],
      'saas': ['software', 'platform', 'app', 'solution', 'subscription', 'trial', 'dashboard'],
      'finance': ['bank', 'invest', 'loan', 'finance', 'trading', 'crypto', 'payment'],
      'healthcare': ['health', 'medical', 'doctor', 'clinic', 'wellness', 'therapy'],
      'education': ['course', 'learn', 'education', 'training', 'certification', 'academy'],
      'realestate': ['property', 'real estate', 'rent', 'apartment', 'house', 'mortgage'],
      'travel': ['hotel', 'flight', 'travel', 'booking', 'vacation', 'tour'],
      'legal': ['lawyer', 'attorney', 'legal', 'law firm', 'consultation']
    };

    const lowerContent = content.toLowerCase();
    const scores: Record<string, number> = {};

    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      scores[category] = keywords.filter(kw => lowerContent.includes(kw)).length;
    }

    const bestMatch = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
    return bestMatch && bestMatch[1] > 0 ? bestMatch[0] : 'default';
  }
}
