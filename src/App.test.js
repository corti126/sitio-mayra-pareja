import { render, screen, act } from '@testing-library/react';
import { Contador } from './componentes/Contador/Contador';

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date(2026, 0, 1, 0, 0, 0));
});

afterEach(() => {
  jest.useRealTimers();
});

test('muestra el título y el botón de celebrar', () => {
  render(<Contador onCelebrate={() => {}} />);
  expect(screen.getByText(/tiempo desde que estamos juntos/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /celebrar/i })).toBeInTheDocument();
});

test('el contador arranca el 6 de junio de 2025', () => {
  render(<Contador onCelebrate={() => {}} />);
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  // Del 6/6/2025 al 1/1/2026 hay menos de un año (209 días).
  expect(screen.getByText(/209 días/)).toBeInTheDocument();
});
