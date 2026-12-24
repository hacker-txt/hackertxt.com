import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toaster } from 'sonner';
import Generator from '@/app/generator/page';

beforeAll(() => {
  window.matchMedia ??= (() => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  })) as any;
});

function setup() {
  const { container } = render(
    <>
      <Generator />
      <Toaster />
    </>,
  );
  const preview = () =>
    container
      .querySelector('pre')!
      .textContent!.split('\n')
      .filter((line) => line && !line.startsWith('#'));
  const input = container.querySelector<HTMLInputElement>('input[type=file]')!;
  const importFile = (text: string) =>
    fireEvent.change(input, {
      target: { files: [new File([text], 'hacker.txt')] },
    });
  return { preview, input, importFile };
}

const contact = 'Security-Contact: security@example.com';

it.each([
  [
    'keeps a restricted window that a domain inherits',
    [
      'Allow-Pentesting: yes',
      contact,
      'Testing-Window: 00:00-06:00 UTC',
      'Rules: api.example.com',
      'Testing-Types: SQLi',
    ],
  ],
  [
    'keeps domain rules when testing is off globally',
    [
      'Allow-Pentesting: no',
      'Testing-Scope: example.com',
      contact,
      'Testing-Window: 00:00-06:00 UTC',
      'Testing-Types: -DDoS',
      'Rules: lab.example.com',
      'Allow-Pentesting: yes',
    ],
  ],
  [
    'keeps an explicit permission that matches the global one',
    [
      'Allow-Pentesting: no',
      contact,
      'Rules: api.example.com',
      'Allow-Pentesting: no',
    ],
  ],
])('%s through import and export', async (_, lines) => {
  const { preview, importFile } = setup();
  importFile(lines.join('\n'));
  await waitFor(() => expect(preview()).toEqual(lines));
});

it('lets an inherited rule follow the global permission', async () => {
  const { preview, importFile } = setup();
  importFile(`Allow-Pentesting: yes\n${contact}\nRules: api.example.com`);
  await waitFor(() => expect(preview()).toContain('Rules: api.example.com'));
  await userEvent.selectOptions(
    screen.getByRole('combobox', { name: 'Allow Pentesting' }),
    'no',
  );
  expect(preview()[0]).toBe('Allow-Pentesting: no');
  expect(preview()).toContain('Rules: api.example.com');
  expect(preview()).not.toContain('Allow-Pentesting: yes');
});

it('blocks export while a domain rule has no domain', async () => {
  const { importFile } = setup();
  importFile(`Allow-Pentesting: yes\n${contact}`);
  const download = screen.getByRole('button', { name: 'Download file' });
  await waitFor(() => expect(download).toBeEnabled());
  await userEvent.click(
    screen.getByRole('button', { name: 'Add Domain Rule' }),
  );
  expect(download).toBeDisabled();
  await userEvent.type(
    screen.getByRole('textbox', { name: 'Domain rule 1 domains' }),
    'api.example.com',
  );
  expect(download).toBeEnabled();
});

it('offers controls for imported types outside the built-in list', async () => {
  const { preview, importFile } = setup();
  importFile(`Allow-Pentesting: yes\n${contact}\nTesting-Types: -Fuzzing`);
  const fuzzing = await screen.findByRole('combobox', { name: 'Fuzzing' });
  await userEvent.selectOptions(fuzzing, 'undefined');
  expect(preview().join()).not.toContain('Fuzzing');
  await userEvent.selectOptions(fuzzing, 'allowed');
  expect(preview()).toContain('Testing-Types: Fuzzing');
});

it('explains why an import was rejected and leaves the form alone', async () => {
  const { preview, importFile } = setup();
  const before = preview();
  importFile(`Allow-Pentesting: yes\n${contact}\ntesting-types: -DDoS`);
  expect(await screen.findByText(/testing-types: -DDoS/)).toBeInTheDocument();
  expect(preview()).toEqual(before);
});
