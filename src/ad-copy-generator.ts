/**
 * Ad Copy Generator
 * Creates Google RSA and Meta ad copy based on website info and keywords
 */

import type { WebsiteInfo } from './website-analyzer.js';
import type { KeywordData } from './keyword-researcher.js';

export interface GoogleRSA {
  headlines: string[]; // 15 headlines, 30 chars max each
  descriptions: string[]; // 4 descriptions, 90 chars max each
  paths: [string, string]; // 2 paths, 15 chars max each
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

export class AdCopyGenerator {
  generate(websiteInfo: WebsiteInfo, keywords: KeywordData[]): AdCopySet {
    return {
      google: this.generateGoogleRSA(websiteInfo, keywords),
      meta: this.generateMetaCopy(websiteInfo)
    };
  }

  private generateGoogleRSA(websiteInfo: WebsiteInfo, keywords: KeywordData[]): GoogleRSA[] {
    const highIntentKeywords = keywords
      .filter(k => k.searchIntent === 'high')
      .slice(0, 5)
      .map(k => k.keyword);

    const headlines = this.createHeadlines(websiteInfo, highIntentKeywords);
    const descriptions = this.createDescriptions(websiteInfo);

    return [{
      headlines: this.ensureHeadlineCount(headlines),
      descriptions: this.ensureDescriptionCount(descriptions),
      paths: this.createPaths(websiteInfo),
      finalUrl: websiteInfo.url
    }];
  }

  private createHeadlines(websiteInfo: WebsiteInfo, keywords: string[]): string[] {
    const name = websiteInfo.companyName;
    const headlines: string[] = [
      `${name}官方`,
      `${name} - 立即访问`,
      '立即了解更多',
      '免费获取报价',
      '专业解决方案',
      '值得信赖的品牌',
      '客户好评如潮',
      '立即开始体验',
      '限时优惠活动',
      '免费试用',
    ];

    // Add keyword-based headlines
    keywords.forEach(kw => {
      if (kw.length <= 25) {
        headlines.push(`${kw}`);
      }
    });

    return headlines.map(h => this.truncate(h, 30));
  }

  private createDescriptions(websiteInfo: WebsiteInfo): string[] {
    const descriptions = [
      '我们提供专业的产品和服务，帮助您解决实际问题。立即访问了解更多详情。',
      '行业领先的解决方案，数千客户的信赖之选。免费获取专属方案。',
      '专注品质与服务，为您创造更大价值。立即咨询获取优惠价格。',
      '简单便捷的购买流程，完善的售后保障。点击了解更多产品信息。'
    ];

    return descriptions.map(d => this.truncate(d, 90));
  }

  private createPaths(websiteInfo: WebsiteInfo): [string, string] {
    const path1 = this.sanitizePath(websiteInfo.companyName);
    const path2 = 'special';
    return [path1.substring(0, 15), path2.substring(0, 15)];
  }

  private sanitizePath(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }

  private ensureHeadlineCount(headlines: string[]): string[] {
    const defaults = [
      '立即访问', '了解更多', '获取报价', '免费咨询',
      '专业团队', '优质服务', '客户至上', '品质保证'
    ];

    while (headlines.length < 15) {
      headlines.push(defaults[headlines.length % defaults.length]);
    }

    return headlines.slice(0, 15);
  }

  private ensureDescriptionCount(descriptions: string[]): string[] {
    const defaults = [
      '专业解决方案，值得信赖。立即了解更多详情。',
      '优质产品与服务，满足您的需求。点击查看。',
      '行业经验丰富，客户好评如潮。免费咨询。',
      '简单便捷，价格透明。立即开始您的体验。'
    ];

    while (descriptions.length < 4) {
      descriptions.push(defaults[descriptions.length]);
    }

    return descriptions.slice(0, 4);
  }

  private generateMetaCopy(websiteInfo: WebsiteInfo): MetaAdCopy[] {
    const angles = [
      { name: '问题-解决方案', focus: '痛点' },
      { name: '社交证明', focus: '口碑' },
      { name: '限时优惠', focus: '紧迫' },
      { name: '教育型', focus: '知识' }
    ];

    return angles.map(angle => this.createMetaAdCopy(websiteInfo, angle));
  }

  private createMetaAdCopy(
    websiteInfo: WebsiteInfo,
    angle: { name: string, focus: string }
  ): MetaAdCopy {
    const copies: Record<string, MetaAdCopy> = {
      '问题-解决方案': {
        angle: '问题-解决方案',
        primaryText: '还在为寻找可靠解决方案而烦恼吗？我们专注行业多年，帮助超过10000+客户解决实际问题。专业团队一对一服务，让您的选择更简单。立即咨询，获取免费方案！',
        headline: '专业解决方案 | 免费咨询',
        description: '行业领先，值得信赖',
        cta: '立即咨询'
      },
      '社交证明': {
        angle: '社交证明',
        primaryText: '★★★★★ 客户评分4.9/5\n"服务超出预期，强烈推荐！" - 已有5000+满意客户的选择。品质保证，售后无忧。现在加入，享受新客专属优惠！',
        headline: '5000+客户好评推荐',
        description: '评分4.9，品质保证',
        cta: '了解更多'
      },
      '限时优惠': {
        angle: '限时优惠',
        primaryText: '⚡ 限时特惠活动进行中！\n本月签约客户专享85折优惠，还送价值¥999增值服务。名额有限，先到先得。点击了解活动详情，锁定您的专属优惠！',
        headline: '限时85折 | 名额有限',
        description: '新客专享优惠进行中',
        cta: '立即抢购'
      },
      '教育型': {
        angle: '教育型',
        primaryText: '您知道如何选择最适合自己的方案吗？我们整理了2024年行业最新趋势和选购指南，帮助您做出明智决策。关注我们，获取更多专业内容！',
        headline: '2024行业选购指南',
        description: '专业建议，明智选择',
        cta: '获取指南'
      }
    };

    return copies[angle.name] || copies['问题-解决方案'];
  }

  private truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
  }
}
