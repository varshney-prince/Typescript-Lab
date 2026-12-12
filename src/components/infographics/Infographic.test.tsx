import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Infographic } from '@/components/infographics/Infographic';

const diagrams = [
  ['classes-oop', 'A class blueprint'],
  ['conditional-types', 'Conditional types as a type-level if'],
  ['module-graph', 'How modules import from each other'],
  ['runtime-validation', 'From unknown to a safe type'],
] as const;

describe('Infographic', () => {
  it.each(diagrams)('renders the %s diagram', (id, title) => {
    render(<Infographic id={id} />);
    expect(screen.getByText(new RegExp(title, 'i'))).toBeInTheDocument();
  });
});
