import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CurriculumPage } from '@/features/curriculum/CurriculumPage';

describe('CurriculumPage', () => {
  it('renders the expanded module list', () => {
    render(
      <MemoryRouter>
        <CurriculumPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: 'The learning path' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Classes & OOP' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Advanced Types' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Type-Safe APIs' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Design Patterns' })).toBeInTheDocument();
  });
});
