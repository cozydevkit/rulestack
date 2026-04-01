import fs from 'fs';
import path from 'path';
import { green, gold, red, dim, bold, cyan } from './colors.js';

export function audit(role) {
  if (!role) {
    console.log(red('  \u2717 Please specify a role: rulestack audit --role <role>'));
    console.log(dim('    Available roles are defined in .rules/roles/'));
    process.exit(1);
  }

  const rulesDir = path.resolve(process.cwd(), '.rules');
  const rolePath = path.join(rulesDir, 'roles', `${role}.md`);

  if (!fs.existsSync(rulesDir)) {
    console.log(red('  \u2717 No .rules/ directory found. Run "rulestack init" first.'));
    process.exit(1);
  }

  if (!fs.existsSync(rolePath)) {
    console.log(red(`  \u2717 Role "${role}" not found at .rules/roles/${role}.md`));

    // List available roles
    const rolesDir = path.join(rulesDir, 'roles');
    if (fs.existsSync(rolesDir)) {
      const available = fs.readdirSync(rolesDir)
        .filter(f => f.endsWith('.md'))
        .map(f => f.replace('.md', ''));
      if (available.length > 0) {
        console.log(dim(`    Available roles: ${available.join(', ')}`));
      }
    }
    process.exit(1);
  }

  const content = fs.readFileSync(rolePath, 'utf8');
  const lines = content.split('\n');

  // Extract title from first heading
  const titleLine = lines.find(l => l.startsWith('# '));
  const title = titleLine ? titleLine.replace(/^#\s+/, '') : role;

  console.log();
  console.log(bold(gold(`  \u2B21 Audit: ${title}`)));
  console.log();

  let total = 0;
  let checked = 0;

  for (const line of lines) {
    const uncheckedMatch = line.match(/^- \[ \] (.+)/);
    const checkedMatch = line.match(/^- \[x\] (.+)/i);

    if (uncheckedMatch) {
      total++;
      console.log(`  ${dim('\u2610')} ${uncheckedMatch[1]}`);
    } else if (checkedMatch) {
      total++;
      checked++;
      console.log(`  ${green('\u2611')} ${green(checkedMatch[1])}`);
    }
  }

  console.log();
  const remaining = total - checked;
  if (remaining === 0 && total > 0) {
    console.log(bold(green(`  \u2713 All ${total} items complete!`)));
  } else {
    console.log(dim(`  ${checked}/${total} complete, ${remaining} remaining`));
  }
}
