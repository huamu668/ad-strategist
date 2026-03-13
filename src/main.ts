/**
 * AdStrategist - Main Entry Point
 * AI-powered advertising strategy generator
 */

import { StrategyGenerator } from './strategy-generator.js';
import { OutputFormatter } from './output-formatter.js';

export interface CliArgs {
  url: string;
  industry?: string;
  budgetTier: 'conservative' | 'moderate' | 'aggressive';
  output: 'markdown' | 'json' | 'docx';
  lang: 'zh' | 'en';
}

function parseArgs(): CliArgs {
  const args = process.argv.slice(2);

  // Find URL (first non-flag argument or --url=)
  let url = '';
  const urlArg = args.find(a => a.startsWith('--url='));
  if (urlArg) {
    url = urlArg.split('=')[1];
  } else {
    // First positional arg that looks like URL
    url = args.find(a => a.startsWith('http')) || '';
  }

  // Parse other flags
  const industryArg = args.find(a => a.startsWith('--industry='));
  const budgetArg = args.find(a => a.startsWith('--budget-tier='));
  const outputArg = args.find(a => a.startsWith('--output='));
  const langArg = args.find(a => a.startsWith('--lang='));

  return {
    url,
    industry: industryArg ? industryArg.split('=')[1] : undefined,
    budgetTier: (budgetArg?.split('=')[1] as CliArgs['budgetTier']) || 'moderate',
    output: (outputArg?.split('=')[1] as CliArgs['output']) || 'markdown',
    lang: (langArg?.split('=')[1] as CliArgs['lang']) || 'zh'
  };
}

function validateArgs(args: CliArgs): boolean {
  if (!args.url) {
    console.error('❌ Error: Please provide a website URL');
    console.log('\nUsage: ad-strategist <url> [options]');
    console.log('\nOptions:');
    console.log('  --industry=<industry>     Industry category');
    console.log('  --budget-tier=<tier>      conservative|moderate|aggressive (default: moderate)');
    console.log('  --output=<format>         markdown|json|docx (default: markdown)');
    console.log('  --lang=<lang>             zh|en (default: zh)');
    return false;
  }

  try {
    new URL(args.url);
  } catch {
    console.error(`❌ Error: Invalid URL: ${args.url}`);
    return false;
  }

  return true;
}

async function main() {
  const args = parseArgs();

  if (!validateArgs(args)) {
    process.exit(1);
  }

  console.log('🚀 AdStrategist - AI Advertising Strategy Generator\n');
  console.log(`📍 Analyzing: ${args.url}`);
  console.log(`💰 Budget Tier: ${args.budgetTier}`);
  console.log(`📄 Output: ${args.output}\n`);

  try {
    const generator = new StrategyGenerator(args);
    const strategy = await generator.generate();

    const formatter = new OutputFormatter(strategy, args);
    const outputPath = await formatter.save();

    console.log(`\n✅ Strategy generated successfully!`);
    console.log(`📁 Saved to: ${outputPath}`);

  } catch (error) {
    console.error('\n❌ Error generating strategy:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
