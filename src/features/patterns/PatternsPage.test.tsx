import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PatternsPage } from '@/features/patterns/PatternsPage';

describe('PatternsPage', () => {
  it('renders the pattern library and filters by category', () => {
    render(
      <MemoryRouter>
        <PatternsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Design patterns, typed' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Singleton' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Observer' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Abstract Factory' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Iterator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'State' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Interpreter' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /structural/i }));

    expect(screen.getByRole('heading', { name: 'Adapter' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Decorator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Facade' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Composite' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bridge' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Flyweight' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Singleton' })).not.toBeInTheDocument();
  });

  it('links each pattern card to its lesson', () => {
    render(
      <MemoryRouter>
        <PatternsPage />
      </MemoryRouter>,
    );

    const links = screen.getAllByRole('link', { name: /open lesson/i });
    expect(links).toHaveLength(23);
    expect(links[0]).toHaveAttribute('href', '/learn/design-patterns/dp-singleton');
  });
});
