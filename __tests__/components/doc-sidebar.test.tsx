import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DocSidebar } from '@/components/doc-sidebar';

jest.mock('next/navigation', () => ({
  usePathname: () => '/docs/directives',
}));

const links = [
  { title: 'Core Directives', slug: 'directives', category: 'Specification' },
  { title: 'Reporting', slug: 'reporting', category: 'Guidelines' },
];

it('collapses the current category and keeps keyboard focus', async () => {
  render(<DocSidebar links={links} />);
  expect(screen.getByText('Core Directives')).toBeInTheDocument();
  screen.getByRole('button', { name: 'Specification' }).focus();
  await userEvent.keyboard('{Enter}');
  const toggle = screen.getByRole('button', { name: 'Specification' });
  expect(screen.queryByText('Core Directives')).not.toBeInTheDocument();
  expect(toggle).toHaveFocus();
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
