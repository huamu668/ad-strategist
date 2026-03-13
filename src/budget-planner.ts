/**
 * Budget Planner
 * Creates tiered budget plans based on industry benchmarks
 */

import type { IndustryBenchmark } from './strategy-generator.js';

export interface BudgetPlan {
  tier: 'conservative' | 'moderate' | 'aggressive';
  tierName: string;
  dailyBudget: number;
  monthlyBudget: number;
  expectedClicks: number;
  expectedConversions: number;
  estimatedCpa: number;
  recommendedRoas: string;
  allocation: Allocation[];
  notes: string[];
}

export interface Allocation {
  channel: string;
  campaign: string;
  dailyBudget: number;
  percentage: number;
}

export class BudgetPlanner {
  createPlans(
    benchmark: IndustryBenchmark,
    preferredTier?: 'conservative' | 'moderate' | 'aggressive'
  ): BudgetPlan[] {
    const plans: BudgetPlan[] = [
      this.createConservativePlan(benchmark),
      this.createModeratePlan(benchmark),
      this.createAggressivePlan(benchmark)
    ];

    if (preferredTier) {
      // Reorder to put preferred tier first
      const preferred = plans.find(p => p.tier === preferredTier);
      const others = plans.filter(p => p.tier !== preferredTier);
      return preferred ? [preferred, ...others] : plans;
    }

    return plans;
  }

  private createConservativePlan(benchmark: IndustryBenchmark): BudgetPlan {
    const dailyBudget = Math.round(benchmark.avgCpc * 20); // ~20 clicks/day
    const monthlyBudget = dailyBudget * 30;
    const ctr = parseFloat(benchmark.avgCtr) / 100;
    const expectedClicks = Math.round(monthlyBudget / benchmark.avgCpc);
    const expectedConversions = Math.round(expectedClicks * 0.02); // 2% CVR

    return {
      tier: 'conservative',
      tierName: '保守型',
      dailyBudget,
      monthlyBudget,
      expectedClicks,
      expectedConversions,
      estimatedCpa: Math.round(monthlyBudget / Math.max(expectedConversions, 1)),
      recommendedRoas: '3:1 - 4:1',
      allocation: [
        { channel: 'Google', campaign: '搜索-品牌词', dailyBudget: Math.round(dailyBudget * 0.3), percentage: 30 },
        { channel: 'Google', campaign: '搜索-通用词', dailyBudget: Math.round(dailyBudget * 0.5), percentage: 50 },
        { channel: 'Meta', campaign: '再营销', dailyBudget: Math.round(dailyBudget * 0.2), percentage: 20 }
      ],
      notes: [
        '专注高意图关键词，控制无效花费',
        '优先品牌词保护，防止竞品截流',
        'Meta以再营销为主，提高转化效率',
        '建议运行4-6周后再考虑扩量',
        '适合：预算有限、测试新渠道、验证转化路径'
      ]
    };
  }

  private createModeratePlan(benchmark: IndustryBenchmark): BudgetPlan {
    const dailyBudget = Math.round(benchmark.avgCpc * 50); // ~50 clicks/day
    const monthlyBudget = dailyBudget * 30;
    const expectedClicks = Math.round(monthlyBudget / benchmark.avgCpc);
    const expectedConversions = Math.round(expectedClicks * 0.025); // 2.5% CVR

    return {
      tier: 'moderate',
      tierName: '均衡型',
      dailyBudget,
      monthlyBudget,
      expectedClicks,
      expectedConversions,
      estimatedCpa: Math.round(monthlyBudget / Math.max(expectedConversions, 1)),
      recommendedRoas: '2.5:1 - 3.5:1',
      allocation: [
        { channel: 'Google', campaign: '搜索-品牌词', dailyBudget: Math.round(dailyBudget * 0.15), percentage: 15 },
        { channel: 'Google', campaign: '搜索-通用词', dailyBudget: Math.round(dailyBudget * 0.35), percentage: 35 },
        { channel: 'Google', campaign: 'PMAX', dailyBudget: Math.round(dailyBudget * 0.25), percentage: 25 },
        { channel: 'Meta', campaign: '新客-兴趣', dailyBudget: Math.round(dailyBudget * 0.15), percentage: 15 },
        { channel: 'Meta', campaign: '再营销', dailyBudget: Math.round(dailyBudget * 0.1), percentage: 10 }
      ],
      notes: [
        '平衡获客与规模化，适合大多数企业',
        '加入PMAX探索增量机会',
        'Meta新客+再营销组合',
        '保留20%预算用于测试和优化',
        '适合：稳定成长期、寻求平衡ROI的企业'
      ]
    };
  }

  private createAggressivePlan(benchmark: IndustryBenchmark): BudgetPlan {
    const dailyBudget = Math.round(benchmark.avgCpc * 150); // ~150 clicks/day
    const monthlyBudget = dailyBudget * 30;
    const expectedClicks = Math.round(monthlyBudget / benchmark.avgCpc);
    const expectedConversions = Math.round(expectedClicks * 0.03); // 3% CVR

    return {
      tier: 'aggressive',
      tierName: '激进型',
      dailyBudget,
      monthlyBudget,
      expectedClicks,
      expectedConversions,
      estimatedCpa: Math.round(monthlyBudget / Math.max(expectedConversions, 1)),
      recommendedRoas: '2:1 - 3:1',
      allocation: [
        { channel: 'Google', campaign: '搜索-品牌词', dailyBudget: Math.round(dailyBudget * 0.1), percentage: 10 },
        { channel: 'Google', campaign: '搜索-通用词', dailyBudget: Math.round(dailyBudget * 0.3), percentage: 30 },
        { channel: 'Google', campaign: '搜索-竞品词', dailyBudget: Math.round(dailyBudget * 0.15), percentage: 15 },
        { channel: 'Google', campaign: 'PMAX', dailyBudget: Math.round(dailyBudget * 0.25), percentage: 25 },
        { channel: 'Google', campaign: '展示-再营销', dailyBudget: Math.round(dailyBudget * 0.05), percentage: 5 },
        { channel: 'Meta', campaign: '新客-兴趣', dailyBudget: Math.round(dailyBudget * 0.08), percentage: 8 },
        { channel: 'Meta', campaign: '新客-类似受众', dailyBudget: Math.round(dailyBudget * 0.05), percentage: 5 },
        { channel: 'Meta', campaign: '再营销', dailyBudget: Math.round(dailyBudget * 0.02), percentage: 2 }
      ],
      notes: [
        '全渠道覆盖，最大化市场渗透',
        '竞品词投放，主动争夺市场份额',
        'YouTube/TikTok等视频渠道探索',
        '需要专业团队日常优化',
        '适合：快速增长期、充足预算、竞争激烈的行业'
      ]
    };
  }
}
