/**
 * Strategy Generator Core
 * Orchestrates the entire strategy generation process
 */

import type { CliArgs } from './main.js';
import { WebsiteAnalyzer, type WebsiteInfo } from './website-analyzer.js';
import { KeywordResearcher, type KeywordData } from './keyword-researcher.js';
import { AdCopyGenerator, type GoogleRSA } from './ad-copy-generator.js';
import type { MetaAdCopy } from './ad-copy-generator.js';
import { BudgetPlanner, type BudgetPlan } from './budget-planner.js';

export interface IndustryBenchmark {
  avgCpc: number;
  avgCtr: string;
  avgCpm: string;
  competition: 'low' | 'medium' | 'high';
}

export interface GoogleAdsStrategy {
  campaigns: Campaign[];
  keywords: KeywordData[];
  negativeKeywords: string[];
  adCopy: GoogleRSA[];
}

export interface Campaign {
  name: string;
  type: string;
  priority: 'high' | 'medium' | 'low';
  goal: string;
  budgetSplit: number;
  targeting: string;
}

export interface MetaAdsStrategy {
  campaigns: MetaCampaign[];
  audiences: Audience[];
  creatives: Creative[];
  adCopy: MetaAdCopy[];
}

export interface MetaCampaign {
  name: string;
  objective: string;
  audience: string;
  placement: string;
  budgetPercent: number;
}

export interface Audience {
  name: string;
  type: 'interest' | 'behavior' | 'demographic' | 'custom' | 'lookalike';
  targeting: string[];
}

export interface Creative {
  format: string;
  style: string;
  dimensions: string;
  recommendations: string[];
}

export interface OptimizationTask {
  week: number;
  days: string;
  tasks: string[];
  metrics: string[];
}

export interface AdStrategy {
  websiteInfo: WebsiteInfo;
  industryBenchmark: IndustryBenchmark;
  googleAds: GoogleAdsStrategy;
  metaAds: MetaAdsStrategy;
  budgetPlans: BudgetPlan[];
  optimizationRoadmap: OptimizationTask[];
  generatedAt: string;
  args: CliArgs;
}

export class StrategyGenerator {
  private args: CliArgs;
  private websiteAnalyzer: WebsiteAnalyzer;
  private keywordResearcher: KeywordResearcher;
  private adCopyGenerator: AdCopyGenerator;
  private budgetPlanner: BudgetPlanner;

  constructor(args: CliArgs) {
    this.args = args;
    this.websiteAnalyzer = new WebsiteAnalyzer();
    this.keywordResearcher = new KeywordResearcher();
    this.adCopyGenerator = new AdCopyGenerator();
    this.budgetPlanner = new BudgetPlanner();
  }

  async generate(): Promise<AdStrategy> {
    console.log('🔍 Step 1/5: Analyzing website...');
    const websiteInfo = await this.websiteAnalyzer.analyze(this.args.url);

    console.log('📊 Step 2/5: Researching keywords & benchmarks...');
    const keywords = await this.keywordResearcher.research(
      websiteInfo,
      this.args.industry
    );
    const benchmark = this.getIndustryBenchmark(websiteInfo.category);

    console.log('✍️  Step 3/5: Generating ad copy...');
    const adCopy = this.adCopyGenerator.generate(websiteInfo, keywords);

    console.log('💰 Step 4/5: Creating budget plans...');
    const budgetPlans = this.budgetPlanner.createPlans(
      benchmark,
      this.args.budgetTier
    );

    console.log('📅 Step 5/5: Building optimization roadmap...');
    const roadmap = this.createOptimizationRoadmap();

    console.log('🎯 Generating Meta Ads strategy...');
    const metaStrategy = this.generateMetaStrategy(websiteInfo, adCopy.meta);

    const googleStrategy: GoogleAdsStrategy = {
      campaigns: this.createGoogleCampaigns(),
      keywords: keywords,
      negativeKeywords: this.generateNegativeKeywords(websiteInfo),
      adCopy: adCopy.google
    };

    return {
      websiteInfo,
      industryBenchmark: benchmark,
      googleAds: googleStrategy,
      metaAds: metaStrategy,
      budgetPlans,
      optimizationRoadmap: roadmap,
      generatedAt: new Date().toISOString(),
      args: this.args
    };
  }

  private getIndustryBenchmark(category: string): IndustryBenchmark {
    const benchmarks: Record<string, IndustryBenchmark> = {
      'ecommerce': { avgCpc: 0.88, avgCtr: '3.2%', avgCpm: '$12', competition: 'high' },
      'saas': { avgCpc: 4.50, avgCtr: '2.1%', avgCpm: '$22', competition: 'high' },
      'finance': { avgCpc: 8.50, avgCtr: '1.5%', avgCpm: '$35', competition: 'high' },
      'healthcare': { avgCpc: 3.20, avgCtr: '3.0%', avgCpm: '$15', competition: 'medium' },
      'education': { avgCpc: 2.80, avgCtr: '3.5%', avgCpm: '$11', competition: 'medium' },
      'realestate': { avgCpc: 1.80, avgCtr: '2.8%', avgCpm: '$14', competition: 'medium' },
      'travel': { avgCpc: 1.20, avgCtr: '4.0%', avgCpm: '$10', competition: 'high' },
      'legal': { avgCpc: 6.50, avgCtr: '1.8%', avgCpm: '$28', competition: 'high' },
      'default': { avgCpc: 2.00, avgCtr: '2.5%', avgCpm: '$15', competition: 'medium' }
    };

    return benchmarks[category] || benchmarks['default'];
  }

  private createGoogleCampaigns(): Campaign[] {
    return [
      { name: '搜索-品牌词', type: 'Search', priority: 'high', goal: '品牌保护', budgetSplit: 15, targeting: '品牌关键词' },
      { name: '搜索-通用词', type: 'Search', priority: 'high', goal: '获取意向流量', budgetSplit: 40, targeting: '产品/服务关键词' },
      { name: '搜索-竞品词', type: 'Search', priority: 'medium', goal: '竞争获客', budgetSplit: 15, targeting: '竞争对手关键词' },
      { name: 'PMAX效果最大化', type: 'Performance Max', priority: 'medium', goal: '规模化转化', budgetSplit: 25, targeting: '全渠道' },
      { name: '展示-再营销', type: 'Display', priority: 'high', goal: '挽回流失', budgetSplit: 5, targeting: '网站访客' }
    ];
  }

  private generateNegativeKeywords(websiteInfo: WebsiteInfo): string[] {
    const baseNegatives = [
      '免费', '破解', '盗版', 'torrent', 'crack',
      'cheap', 'discount', 'sale', 'clearance',
      'job', 'career', 'hiring', 'employment',
      'pdf', 'download', 'template',
      'diy', 'tutorial', 'how to',
      'review', 'complaint', 'scam',
      'alternative', 'competitor', 'vs'
    ];

    if (websiteInfo.category === 'saas') {
      baseNegatives.push(...['开源', 'open source', 'github', 'self hosted']);
    }

    if (websiteInfo.category === 'ecommerce') {
      baseNegatives.push(...['批发', 'wholesale', 'bulk', 'reseller']);
    }

    return baseNegatives;
  }

  private generateMetaStrategy(websiteInfo: WebsiteInfo, adCopy: MetaAdCopy[]): MetaAdsStrategy {
    const campaigns: MetaCampaign[] = [
      { name: '新客-兴趣定向', objective: 'Awareness', audience: '兴趣行为受众', placement: '全版位', budgetPercent: 35 },
      { name: '新客-类似受众', objective: 'Reach', audience: '1-3%相似受众', placement: '全版位', budgetPercent: 25 },
      { name: '再营销-转化', objective: 'Conversion', audience: '7/30/90天访客', placement: '全版位', budgetPercent: 30 },
      { name: '老客户-互动', objective: 'Engagement', audience: '现有客户', placement: '全版位', budgetPercent: 10 }
    ];

    const audiences: Audience[] = [
      {
        name: '核心兴趣受众',
        type: 'interest',
        targeting: websiteInfo.targetAudience?.interests || ['相关兴趣1', '相关兴趣2']
      },
      {
        name: '行为受众',
        type: 'behavior',
        targeting: ['在线购买者', '高频网购用户', '商务旅行者']
      },
      {
        name: '自定义受众',
        type: 'custom',
        targeting: ['网站访客', '购物车放弃用户', '已转化客户']
      },
      {
        name: '相似受众',
        type: 'lookalike',
        targeting: ['1%相似', '3%相似', '5%相似']
      }
    ];

    const creatives: Creative[] = [
      {
        format: '单图广告',
        style: '简洁产品展示',
        dimensions: '1200x628, 1080x1080',
        recommendations: ['高清产品图', '品牌色调', '简洁文案']
      },
      {
        format: '轮播广告',
        style: '产品系列展示',
        dimensions: '1080x1080',
        recommendations: ['多角度展示', '产品对比', '使用场景']
      },
      {
        format: '视频广告',
        style: '15秒产品介绍',
        dimensions: '1080x1920 (Reels), 1200x628',
        recommendations: ['前3秒抓人', '突出卖点', '强CTA']
      },
      {
        format: '集合广告',
        style: '产品目录',
        dimensions: '自动',
        recommendations: ['热门产品', '价格展示', '直接购买']
      }
    ];

    return {
      campaigns,
      audiences,
      creatives,
      adCopy
    };
  }

  private createOptimizationRoadmap(): OptimizationTask[] {
    return [
      {
        week: 1,
        days: 'Day 1-7',
        tasks: [
          '完成广告账户基础设置',
          '安装转化追踪代码（GA4/GTM/Meta Pixel）',
          '验证转化事件正常触发',
          '设置初始出价策略（建议：人工出价→最大化转化）',
          '启用搜索词报告监控'
        ],
        metrics: ['展示次数', '点击次数', 'CTR', 'CPC']
      },
      {
        week: 2,
        days: 'Day 8-14',
        tasks: [
          '分析搜索词报告，添加否定关键词',
          '暂停CTR低于1%的广告组',
          '调整出价：高转化词+20%，低转化词-30%',
          '扩展高绩效RSA标题和描述',
          '创建新的受众测试组'
        ],
        metrics: ['质量得分', '转化率', '每次转化成本']
      },
      {
        week: 3,
        days: 'Day 15-21',
        tasks: [
          '将高绩效关键词移至单独广告组',
          '增加预算到ROI>2的Campaign',
          '测试新的广告创意（A/B测试）',
          '优化落地页加载速度',
          '扩大类似受众范围（1%→3%）'
        ],
        metrics: ['ROAS', '转化量', '受众覆盖率']
      },
      {
        week: 4,
        days: 'Day 22-30',
        tasks: [
          '分析整月数据，识别Top 20%关键词',
          '调整出价策略为tCPA或tROAS',
          '排除表现差的设备/时段/地理位置',
          '准备下月广告素材更新',
          '生成月度报告并制定下月计划'
        ],
        metrics: ['月度ROAS', '总转化量', '获客成本趋势']
      }
    ];
  }
}
