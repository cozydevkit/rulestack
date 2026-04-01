import fs from 'fs';
import path from 'path';
import { green, gold, dim, bold, red } from './colors.js';

const CORE_FILES = [
  'core/code-preservation.md',
  'core/ui-tokens.md',
  'core/responsive.md',
  'core/ai-communication.md',
];

const FULL_FILES = [
  ...CORE_FILES,
  'core/boundaries.md',
  'core/naming.md',
  'core/error-handling.md',
  'roles/architect.md',
  'roles/backend.md',
  'roles/frontend.md',
  'roles/security.md',
  'roles/qa.md',
  'roles/devops.md',
  'roles/reviewer.md',
  'prompts/cosco-template.md',
  'prompts/audit-template.md',
  'prompts/build-phases.md',
  'prompts/system-prompt.md',
  'prompts/context-loading.md',
  'prompts/task-framing.md',
  'quality/performance.md',
  'quality/accessibility.md',
  'quality/security.md',
  'quality/testing.md',
  'quality/documentation.md',
];

function getTemplatesDir() {
  const thisFile = decodeURIComponent(new URL(import.meta.url).pathname);
  return path.resolve(path.dirname(thisFile), '..', 'templates');
}

function askOverwrite() {
  return new Promise((resolve) => {
    process.stdout.write(gold('Already exists. Overwrite? [y/N] '));
    process.stdin.setEncoding('utf8');
    process.stdin.resume();
    process.stdin.once('data', (data) => {
      process.stdin.pause();
      const answer = data.trim().toLowerCase();
      resolve(answer === 'y' || answer === 'yes');
    });
  });
}

export async function init(preset = 'full') {
  const targetDir = path.resolve(process.cwd(), '.rules');
  const templatesDir = getTemplatesDir();

  const files = preset === 'minimal' ? CORE_FILES : FULL_FILES;

  // Check if .rules/ already exists
  if (fs.existsSync(targetDir)) {
    const proceed = await askOverwrite();
    if (!proceed) {
      console.log(dim('  Cancelled.'));
      return;
    }
  }

  // Create directories
  const categories = [...new Set(files.map(f => path.dirname(f)))];
  for (const cat of categories) {
    fs.mkdirSync(path.join(targetDir, cat), { recursive: true });
  }

  // Copy template files
  let count = 0;
  for (const file of files) {
    const src = path.join(templatesDir, file);
    const dest = path.join(targetDir, file);

    if (!fs.existsSync(src)) {
      console.log(red(`  \u2717 Template not found: ${file}`));
      continue;
    }

    fs.copyFileSync(src, dest);
    count++;
    console.log(green(`  \u2713 Created .rules/${file}`));
  }

  // Create rulestack.config.json
  const config = {
    version: '0.1.0',
    preset,
    createdAt: new Date().toISOString(),
    rules: files,
  };
  const configPath = path.join(targetDir, 'rulestack.config.json');
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n');
  console.log(green(`  \u2713 Created .rules/rulestack.config.json`));

  console.log();
  console.log(bold(green(`\u2713 ${count} rules installed. Your codebase is now governed.`)));
}
