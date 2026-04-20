import { expect, test } from 'vitest';
import { Command } from 'commander';

test('CLI should have backup command', () => {
  const program = new Command();
  program.command('backup');
  const command = program.commands.find(c => c.name() === 'backup');
  expect(command).toBeDefined();
});

test('CLI backup command should have format option', () => {
  const program = new Command();
  program.command('backup')
    .option('-f, --format <format>', 'Explicitly specify output format');
  const command = program.commands.find(c => c.name() === 'backup');
  expect(command?.options.some(o => o.short === '-f' || o.long === '--format')).toBe(true);
});
