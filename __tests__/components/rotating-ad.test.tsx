import { act, fireEvent, render, screen } from '@testing-library/react';
import { RotatingAd } from '@/components/rotating-ad';

beforeEach(() => {
  jest.useFakeTimers();
  window.matchMedia = (() => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  })) as any;
});
afterEach(() => jest.useRealTimers());

const current = () =>
  screen
    .getAllByRole('button', { name: /Go to ad/ })
    .findIndex((dot) => dot.getAttribute('aria-current') === 'true');

it('rotates until the reader pauses it', () => {
  render(<RotatingAd />);
  act(() => jest.advanceTimersByTime(5000));
  expect(current()).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: 'Pause ads' }));
  act(() => jest.advanceTimersByTime(20000));
  expect(current()).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: 'Play ads' }));
  act(() => jest.advanceTimersByTime(5000));
  expect(current()).toBe(2);
});

it('resumes on request while the pointer is still over the ad', () => {
  const { container } = render(<RotatingAd />);
  fireEvent.mouseEnter(container.firstElementChild!);
  act(() => jest.advanceTimersByTime(20000));
  expect(current()).toBe(0);
  fireEvent.click(screen.getByRole('button', { name: 'Pause ads' }));
  fireEvent.click(screen.getByRole('button', { name: 'Play ads' }));
  act(() => jest.advanceTimersByTime(5000));
  expect(current()).toBe(1);
});

it('stays on an ad the reader picks', () => {
  render(<RotatingAd />);
  fireEvent.click(screen.getByRole('button', { name: 'Go to ad 3' }));
  act(() => jest.advanceTimersByTime(20000));
  expect(current()).toBe(2);
});
