/**
 * Output Formatter
 * Formats and saves the strategy in various formats
 */

import * as fs from 'fs/promises';
import * as path from 'path';
import * as os from 'os';
import type { CliArgs } from './main.js';
import type { AdStrategy } from './strategy-generator.js';
import type { GoogleRSA, MetaAdCopy } from './ad-copy-generator.js';

export class OutputFormatter {
  private strategy: AdStrategy;
  private args: CliArgs;

  constructor(strategy: AdStrategy, args: CliArgs) {
    this.strategy = strategy;
    this.args = args;
  }

  async save(): Promise<string> {
    const domain = new URL(this.strategy.websiteInfo.url).hostname.replace('www.', '');
    const date = new Date().toISOString().split('T')[0];
    const filename = `${date}_${domain}_广告策略`;

    const outputDir = path.join(os.homedir(), 'Documents', 'ad-strategies');
    await fs.mkdir(outputDir, { recursive: true });

    const ext = this.args.output === 'json' ? 'json' : this.args.output === 'docx' ? 'docx' : 'md';
    const filepath = path.join(outputDir, `${filename}.${ext}`);

    let content: string;
    switch (this.args.output) {
      case 'json':
        content = this.toJSON();
        break;
      case 'docx':
        content = this.toMarkdown(); // Fallback to markdown for now
        break;
      case 'markdown':
      default:
        content = this.toMarkdown();
    }

    await fs.writeFile(filepath, content, 'utf-8');
    return filepath;
  }

  private toJSON(): string {
    return JSON.stringify(this.strategy, null, 2);
  }

  private toMarkdown(): string {
    const s = this.strategy;
    const info = s.websiteInfo;

    return `# ${info.companyName} 广告投放策略方案

> 生成时间：${new Date(s.generatedAt).toLocaleString('zh-CN')}
> 分析网站：${info.url}
> 预算档位：${this.getTierName(s.args.budgetTier)}

---

## 1. 执行摘要

### 业务概况
- **公司名称**：${info.companyName}
- **业务类型**：${info.category}
- **主要产品**：${info.products.join('、') || '待分析'}
- **目标受众**：${info.targetAudience?.description || '待分析'}

### 推荐投放组合
| 渠道 | 预算占比 | 主要目标 |
|------|---------|---------|
| Google Ads | 60-70% | 搜索意图捕获、规模化转化 |
| Meta Ads | 30-40% | 品牌认知、社交转化、再营销 |

### 预估月度预算
${this.formatBudgetPlans(s.budgetPlans)}

---

## 2. Google Ads 策略

### 2.1 广告系列结构
${this.formatGoogleCampaigns(s.googleAds.campaigns)}

### 2.2 关键词策略
${this.formatKeywords(s.googleAds.keywords)}

### 2.3 广告文案（RSA）
${s.googleAds.adCopy.map((rsa, i) => this.formatRSA(rsa, i)).join('\n\n')}

### 2.4 否定关键词
| 关键词 | 排除原因 |
|--------|---------|
${s.googleAds.negativeKeywords.map(k => `| ${k} | 避免无效流量 |`).join('\n')}

---

## 3. Meta Ads 策略

### 3.1 广告系列结构
${this.formatMetaCampaigns(s.metaAds.campaigns)}

### 3.2 受众定位
${this.formatAudiences(s.metaAds.audiences)}

### 3.3 创意方向
${this.formatCreatives(s.metaAds.creatives)}

### 3.4 广告文案模板
${s.metaAds.adCopy.map(copy => this.formatMetaCopy(copy)).join('\n\n')}

---

## 4. 预算方案详解

${s.budgetPlans.map(plan => this.formatBudgetPlan(plan)).join('\n\n')}

---

## 5. 30天优化路线图

${s.optimizationRoadmap.map(week => this.formatWeek(week)).join('\n\n')}

---

## 6. 行业基准参考

| 指标 | 数值 | 竞争程度 |
|------|------|---------|
| 平均CPC | $${s.industryBenchmark.avgCpc} | ${s.industryBenchmark.competition} |
| 平均CTR | ${s.industryBenchmark.avgCtr} | - |
| Meta CPM | ${s.industryBenchmark.avgCpm} | - |

---

## 7. 重要提醒

### 转化追踪设置（必须）
- [ ] Google Analytics 4 安装
- [ ] Google Tag Manager 配置
- [ ] Meta Pixel 安装
- [ ] 转化事件配置（购买、线索、注册等）
- [ ] 增强型转化设置

### 合规检查
- [ ] 隐私政策页面更新
- [ ] Cookie 同意横幅
- [ ] 广告内容符合平台政策
- [ ] 医疗器械/金融等特殊行业资质

### 测试清单
- [ ] 转化事件测试
- [ ] 广告预览检查
- [ ] 落地页移动端适配
- [ ] 表单功能测试
- [ ] 支付流程测试

---

*本方案由 AdStrategist AI 生成，数据基于行业基准估算，实际表现将因竞争环境、广告质量和落地页体验而异。建议持续监控并优化。*
`;
  }

  private getTierName(tier: string): string {
    const names: Record<string, string> = {
      'conservative': '保守型',
      'moderate': '均衡型',
      'aggressive': '激进型'
    };
    return names[tier] || tier;
  }

  private formatBudgetPlans(plans: AdStrategy['budgetPlans']): string {
    return plans.map(p => {
      return `| ${p.tierName} | $${p.dailyBudget}/天 | $${p.monthlyBudget.toLocaleString()}/月 | ~${p.expectedClicks}点击 | ~${p.expectedConversions}转化 |`;
    }).join('\n');
  }

  private formatGoogleCampaigns(campaigns: AdStrategy['googleAds']['campaigns']): string {
    const header = '| 系列名称 | 类型 | 优先级 | 目标 | 预算占比 |\n|---------|------|--------|------|---------|';
    const rows = campaigns.map(c =>
      `| ${c.name} | ${c.type} | ${c.priority === 'high' ? '高' : c.priority === 'medium' ? '中' : '低'} | ${c.goal} | ${c.budgetSplit}% |`
    ).join('\n');
    return header + '\n' + rows;
  }

  private formatKeywords(keywords: AdStrategy['googleAds']['keywords']): string {
    const header = '| 关键词 | 匹配类型 | 预估CPC | 搜索意图 | 优先级 | 主题 |\n|--------|---------|---------|---------|--------|------|';
    const rows = keywords.slice(0, 20).map(k => {
      const matchType = k.matchType === 'Exact' ? '精确' : k.matchType === 'Phrase' ? '词组' : '广泛';
      const intent = k.searchIntent === 'high' ? '高' : k.searchIntent === 'medium' ? '中' : '低';
      const priority = k.priority === 'high' ? '高' : k.priority === 'medium' ? '中' : '低';
      return `| ${k.keyword} | ${matchType} | $${k.estimatedCpc} | ${intent} | ${priority} | ${k.theme} |`;
    }).join('\n');
    return header + '\n' + rows;
  }

  private formatRSA(rsa: GoogleRSA, index: number): string {
    const headlines = rsa.headlines.map((h, i) => `${i + 1}. ${h} (${h.length}/30)`).join('\n');
    const descriptions = rsa.descriptions.map((d, i) => `${i + 1}. ${d} (${d.length}/90)`).join('\n');

    return `#### RSA ${index + 1}

**标题（15个，30字符以内）：**
${headlines}

**描述（4个，90字符以内）：**
${descriptions}

**路径：** ${rsa.paths[0]}/${rsa.paths[1]}
**最终URL：** ${rsa.finalUrl}
`;
  }

  private formatMetaCampaigns(campaigns: AdStrategy['metaAds']['campaigns']): string {
    const header = '| 系列名称 | 目标 | 受众 | 版位 | 预算占比 |\n|---------|------|------|------|---------|';
    const rows = campaigns.map(c =>
      `| ${c.name} | ${c.objective} | ${c.audience} | ${c.placement} | ${c.budgetPercent}% |`
    ).join('\n');
    return header + '\n' + rows;
  }

  private formatAudiences(audiences: AdStrategy['metaAds']['audiences']): string {
    return audiences.map(a => {
      const typeMap: Record<string, string> = {
        'interest': '兴趣',
        'behavior': '行为',
        'demographic': '人口统计',
        'custom': '自定义',
        'lookalike': '类似受众'
      };
      return `**${a.name}**（${typeMap[a.type]}）
- ${a.targeting.join('\n- ')}`;
    }).join('\n\n');
  }

  private formatCreatives(creatives: AdStrategy['metaAds']['creatives']): string {
    return creatives.map(c => `**${c.format}**
- 风格：${c.style}
- 尺寸：${c.dimensions}
- 建议：${c.recommendations.join('、')}`).join('\n\n');
  }

  private formatMetaCopy(copy: MetaAdCopy): string {
    return `**${copy.angle}**

> 主文案（Primary Text）：
${copy.primaryText}

> 标题（Headline）：${copy.headline}（${copy.headline.length}/40）
> 描述（Description）：${copy.description}（${copy.description.length}/30）
> CTA按钮：${copy.cta}
`;
  }

  private formatBudgetPlan(plan: AdStrategy['budgetPlans'][0]): string {
    const allocation = plan.allocation.map(a =>
      `| ${a.channel} | ${a.campaign} | $${a.dailyBudget}/天 | ${a.percentage}% |`
    ).join('\n');

    return `### ${plan.tierName}方案

| 指标 | 数值 |
|------|------|
| 日预算 | $${plan.dailyBudget} |
| 月预算 | $${plan.monthlyBudget.toLocaleString()} |
| 预估点击 | ${plan.expectedClicks.toLocaleString()}/月 |
| 预估转化 | ${plan.expectedConversions}/月 |
| 预估CPA | $${plan.estimatedCpa} |
| 目标ROAS | ${plan.recommendedRoas} |

**预算分配：**
| 渠道 | 系列 | 日预算 | 占比 |
|------|------|--------|------|
${allocation}

**建议：**
${plan.notes.map(n => `- ${n}`).join('\n')}
`;
  }

  private formatWeek(week: AdStrategy['optimizationRoadmap'][0]): string {
    return `### 第${week.week}周（${week.days}）

**执行任务：**
${week.tasks.map(t => `- [ ] ${t}`).join('\n')}

**关注指标：**
${week.metrics.map(m => `- ${m}`).join('\n')}
`;
  }
}
