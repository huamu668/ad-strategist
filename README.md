# AdStrategist - AI 广告策略师

输入你的网站 URL，AI 自动帮你生成完整的 Google Ads + Meta Ads 投放方案。

## 功能特性

- **网站智能分析** — 自动提取业务信息、产品服务、目标受众
- **Google Ads 完整方案**
  - 广告系列结构（搜索、PMAX、展示）
  - 关键词策略 + 匹配类型 + 预估 CPC
  - Responsive Search Ads 文案（15标题+4描述）
  - 否定关键词建议
- **Meta Ads 完整方案**
  - 广告系列结构与目标设定
  - 受众定位（兴趣、行为、类似受众）
  - 创意方向建议
  - 多版本广告文案模板
- **预算规划** — 3档方案（保守/均衡/激进）
- **30天优化路线图** — 可执行的周计划

## 使用方法

### 在 Claude Code 中使用

```
/ad-strategist https://yourwebsite.com --budget-tier=moderate --output=markdown
```

### 参数说明

| 参数 | 说明 | 可选值 | 默认值 |
|------|------|--------|--------|
| `url` | 网站 URL（必填） | - | - |
| `--budget-tier` | 预算档位 | conservative/moderate/aggressive | moderate |
| `--output` | 输出格式 | markdown/json/docx | markdown |
| `--industry` | 行业类别 | - | 自动检测 |
| `--lang` | 语言 | zh/en | zh |

### 命令行使用

```bash
# 安装依赖
npm install

# 编译
npm run build

# 运行
node dist/main.js https://yourwebsite.com --budget-tier=moderate
```

## 输出示例

生成完整的 Markdown 文档，包含：

1. 执行摘要
2. Google Ads 策略（结构/关键词/文案）
3. Meta Ads 策略（受众/创意/文案）
4. 3档预算方案详解
5. 30天优化路线图
6. 行业基准参考
7. 转化追踪设置清单

文件保存至：`~/Documents/ad-strategies/YYYY-MM-DD_<域名>_广告策略.md`

## 技术架构

```
ad-strategist/
├── src/
│   ├── main.ts              # CLI 入口
│   ├── strategy-generator.ts # 策略生成器
│   ├── website-analyzer.ts   # 网站分析
│   ├── keyword-researcher.ts # 关键词研究
│   ├── ad-copy-generator.ts  # 广告文案生成
│   ├── budget-planner.ts     # 预算规划
│   └── output-formatter.ts   # 输出格式化
├── SKILL.md                  # Claude Skill 定义
└── package.json
```

## 注意事项

1. **CPC 估算**基于行业基准数据，实际 CPC 会因竞争、质量得分等因素变化
2. **广告文案**需根据实际业务调整，确保符合平台政策
3. **转化追踪**是成功投放的前提，务必正确安装
4. 建议先使用保守预算测试，验证转化路径后再扩量

## License

MIT
