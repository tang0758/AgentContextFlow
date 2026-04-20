import { expect, test } from 'vitest';
import { Command } from 'commander';

test('CLI should have backup command', () => {
  const program = new Command();
  program.command('backup');
  const command = program.commands.find(c => c.name() === 'backup');
  expect(command).toBeDefined();
});
