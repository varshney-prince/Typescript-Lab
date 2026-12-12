import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { GitPage } from '@/features/git/GitPage';

vi.mock('@/components/markdown/CodeBlock', () => ({
  CodeBlock: ({ code }: { code: string }) => <pre>{code}</pre>,
}));

describe('GitPage', () => {
  it('renders the guide and its section navigation', () => {
    render(
      <MemoryRouter>
        <GitPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Git & GitHub, practically' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Start or clone a repository' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The daily workflow' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'GitHub collaboration' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Undo and recovery' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Troubleshooting common errors' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cheat sheet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Team rules that prevent pain' })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Start a repo' })).toHaveAttribute(
      'href',
      '#start-repo',
    );
    expect(screen.getByRole('link', { name: 'Daily workflow' })).toHaveAttribute(
      'href',
      '#daily-workflow',
    );
    expect(screen.getByRole('link', { name: 'Troubleshooting' })).toHaveAttribute(
      'href',
      '#troubleshooting',
    );
    expect(screen.getByRole('link', { name: 'Team rules' })).toHaveAttribute(
      'href',
      '#team-rules',
    );
  });

  it('shows the core Git and GitHub commands', () => {
    render(
      <MemoryRouter>
        <GitPage />
      </MemoryRouter>,
    );

    expect(screen.getAllByText(/git init/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git clone/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git status/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git add -p/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/gh pr create --fill/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git reset --hard/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git pull --rebase/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/git switch -c rescue-work/).length).toBeGreaterThan(0);
  });
});
