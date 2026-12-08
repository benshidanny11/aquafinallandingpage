import { act, render, screen } from '@testing-library/react';
import App from './App';
import { navigate } from './router';

beforeAll(() => {
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test('renders the landing page with the tagline and store link', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  expect(screen.getAllByText(/every drop matters/i).length).toBeGreaterThan(0);
  expect(screen.getAllByRole('link', { name: /google play/i }).length).toBeGreaterThan(0);
});

test('navigates to the privacy policy', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  act(() => navigate('/privacy'));
  expect(screen.getByRole('heading', { level: 1, name: /privacy policy/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /advertising/i })).toBeInTheDocument();
});

test('world tabs switch the active world', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  const tab = screen.getByRole('tab', { name: /frozen kingdom/i });
  act(() => tab.click());
  expect(tab).toHaveAttribute('aria-selected', 'true');
});
