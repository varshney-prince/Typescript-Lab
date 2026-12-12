import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DashboardPage } from '@/features/dashboard/DashboardPage';

describe('DashboardPage', () => {
  it('renders the hero, stats and learning path', () => {
    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /learn typescript by doing/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /start learning/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /your learning path/i })).toBeInTheDocument();
  });
});
