#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { gold, green, red, dim, bold, cyan } from '../lib/colors.js';
import { init } from '../lib/init.js';
import { audit } from '../lib/audit.js';
import { doctor } from '../lib/doctor.js';
import { list } from '../lib/list.js';

const VERSION = '0.1.0';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ── Parse arguments ──────────────────────────────────────────
const args = process.argv.slice(2);
const command = args[0];

function getFlag(name) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1) return undefined;
  return args[idx + 1];
}

function printBanner() {
  console.log();
  console.log(bold(gold('  \u2B21 RuleStack')) + dim(` v${VERSION}`) + gold(' \u2014 AI Governance for Your Codebase'));
  console.log();
}

function printHelp() {
  printBanner();
  console.log(bold('  Usage:') + ' rulestack <command> [options]');
  console.log();
  console.log(bold('  Commands:'));
  console.log(`    ${cyan('init')}                    Scaffold .rules/ directory`);
  console.log(`    ${cyan('init')} --preset minimal   Core rules only (4 files)`);
  console.log(`    ${cyan('init')} --preset full      All rules (default)`);
  console.log(`    ${cyan('audit')} --role <role>     Print audit checklist for a role`);
  console.log(`    ${cyan('list')}                    List all installed rules`);
  console.log(`    ${cyan('add')} <category/rule>     Add a specific rule from templates`);
  console.log(`    ${cyan('doctor')}                  Validate .rules/ structure`);
  console.log(`    ${cyan('version')}                 Print version`);
  console.log(`    ${cyan('help')}                    Show this help message`);
  console.log();
}

function addRule(ruleRef) {
  if (!ruleRef) {
    console.log(red('  \u2717 Please specify a rule: rulestack add <category/rule>'));
    console.log(dim('    Example: rulestack add roles/backend'));
    process.exit(1);
  }

  // Normalize: add .md if missing
  const file = ruleRef.endsWith('.md') ? ruleRef : `${ruleRef}.md`;
  const templatesDir = path.resolve(__dirname, '..', 'templates');
  const src = path.join(templatesDir, file);
  const rulesDir = path.resolve(process.cwd(), '.rules');
  const dest = path.join(rulesDir, file);

  if (!fs.existsSync(src)) {
    console.log(red(`  \u2717 Template not found: ${file}`));
    console.log(dim('    Available templates:'));

    // List available templates
    const categories = ['core', 'roles', 'prompts', 'quality'];
    for (const cat of categories) {
      const catDir = path.join(templatesDir, cat);
      if (!fs.existsSync(catDir)) continue;
      const files = fs.readdirSync(catDir).filter(f => f.endsWith('.md'));
      for (const f of files) {
        console.log(dim(`      ${cat}/${f.replace('.md', '')}`));
      }
    }
    process.exit(1);
  }

  // Create target directory
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  if (fs.existsSync(dest)) {
    console.log(gold(`  ! Already exists: .rules/${file}`));
    return;
  }

  fs.copyFileSync(src, dest);
  console.log(green(`  \u2713 Added .rules/${file}`));
}

// ── Route commands ───────────────────────────────────────────
switch (command) {
  case 'init': {
    printBanner();
    const preset = getFlag('preset') || 'full';
    if (preset !== 'minimal' && preset !== 'full') {
      console.log(red(`  \u2717 Unknown preset: "${preset}". Use "minimal" or "full".`));
      process.exit(1);
    }
    console.log(dim(`  Preset: ${preset}`));
    console.log();
    await init(preset);
    break;
  }

  case 'audit': {
    const role = getFlag('role');
    audit(role);
    break;
  }

  case 'list': {
    list();
    break;
  }

  case 'add': {
    const ruleRef = args[1];
    addRule(ruleRef);
    break;
  }

  case 'doctor': {
    doctor();
    break;
  }

  case 'version':
  case '--version':
  case '-v': {
    console.log(`rulestack v${VERSION}`);
    break;
  }

  case 'help':
  case '--help':
  case '-h':
  case undefined: {
    printHelp();
    break;
  }

  default: {
    console.log(red(`  \u2717 Unknown command: "${command}"`));
    console.log(dim('    Run "rulestack help" to see available commands.'));
    process.exit(1);
  }
}
