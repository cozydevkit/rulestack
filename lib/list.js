import fs from 'fs';
import path from 'path';
import { green, gold, dim, bold, cyan } from './colors.js';

export function list() {
  const rulesDir = path.resolve(process.cwd(), '.rules');

  if (!fs.existsSync(rulesDir)) {
    console.log(dim('  No .rules/ directory found. Run "rulestack init" first.'));
    process.exit(1);
  }

  console.log();
  console.log(bold(gold('  \u2B21 Installed Rules')));
  console.log();

  const categories = ['core', 'roles', 'prompts', 'quality'];
  let totalFiles = 0;

  for (const cat of categories) {
    const catDir = path.join(rulesDir, cat);
    if (!fs.existsSync(catDir) || !fs.statSync(catDir).isDirectory()) {
      continue;
    }

    const files = fs.readdirSync(catDir).filter(f => f.endsWith('.md')).sort();
    if (files.length === 0) continue;

    console.log(bold(cyan(`  ${cat}/`)) + dim(` (${files.length})`));
    for (const file of files) {
      const name = file.replace('.md', '');
      console.log(green(`    \u2713 `) + name);
      totalFiles++;
    }
    console.log();
  }

  // Check for files not in standard categories
  const allEntries = fs.readdirSync(rulesDir);
  const extraMd = allEntries.filter(f => f.endsWith('.md'));
  if (extraMd.length > 0) {
    console.log(bold(cyan('  (root)')) + dim(` (${extraMd.length})`));
    for (const file of extraMd) {
      const name = file.replace('.md', '');
      console.log(green(`    \u2713 `) + name);
      totalFiles++;
    }
    console.log();
  }

  console.log(dim(`  ${totalFiles} rule(s) total`));
}
