import fs from 'fs';
import path from 'path';
import { green, red, dim, bold, gold } from './colors.js';

export function doctor() {
  const rulesDir = path.resolve(process.cwd(), '.rules');
  let issues = 0;
  let passed = 0;

  console.log();
  console.log(bold(gold('  \u2B21 RuleStack Doctor')));
  console.log();

  // Check .rules/ exists
  if (!fs.existsSync(rulesDir)) {
    console.log(red('  \u2717 .rules/ directory not found'));
    console.log(dim('    Run "rulestack init" to get started.'));
    process.exit(1);
  }
  console.log(green('  \u2713 .rules/ directory exists'));
  passed++;

  // Check rulestack.config.json
  const configPath = path.join(rulesDir, 'rulestack.config.json');
  if (fs.existsSync(configPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (config.version && config.preset) {
        console.log(green(`  \u2713 rulestack.config.json valid (v${config.version}, preset: ${config.preset})`));
        passed++;
      } else {
        console.log(red('  \u2717 rulestack.config.json missing required fields (version, preset)'));
        issues++;
      }
    } catch {
      console.log(red('  \u2717 rulestack.config.json is not valid JSON'));
      issues++;
    }
  } else {
    console.log(red('  \u2717 rulestack.config.json not found'));
    issues++;
  }

  // Check core/code-preservation.md (required)
  const coreFile = path.join(rulesDir, 'core', 'code-preservation.md');
  if (fs.existsSync(coreFile)) {
    console.log(green('  \u2713 core/code-preservation.md exists'));
    passed++;
  } else {
    console.log(red('  \u2717 core/code-preservation.md missing (required)'));
    issues++;
  }

  // Check core/ directory
  const coreDir = path.join(rulesDir, 'core');
  if (fs.existsSync(coreDir) && fs.statSync(coreDir).isDirectory()) {
    const coreFiles = fs.readdirSync(coreDir).filter(f => f.endsWith('.md'));
    console.log(green(`  \u2713 core/ has ${coreFiles.length} rule(s)`));
    passed++;
  } else {
    console.log(red('  \u2717 core/ directory missing'));
    issues++;
  }

  // Check optional directories
  for (const dir of ['roles', 'prompts', 'quality']) {
    const dirPath = path.join(rulesDir, dir);
    if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
      const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.md'));
      console.log(green(`  \u2713 ${dir}/ has ${files.length} file(s)`));
      passed++;
    } else {
      console.log(dim(`  - ${dir}/ not present (optional)`));
    }
  }

  // Summary
  console.log();
  if (issues === 0) {
    console.log(bold(green(`  \u2713 All checks passed (${passed} passed, 0 issues)`)));
  } else {
    console.log(bold(red(`  ${issues} issue(s) found, ${passed} passed`)));
  }
}
