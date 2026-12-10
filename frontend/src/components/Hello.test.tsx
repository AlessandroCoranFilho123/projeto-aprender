import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hello from './Hello';

describe('Hello component', () => {
  it('renders the Aprender+ title', () => {
    render(<Hello />);
    expect(screen.getByText(/Aprender\+/)).toBeInTheDocument();
  });

  it('renders the Fase 1 subtitle', () => {
    render(<Hello />);
    expect(screen.getByText(/Fase 1/)).toBeInTheDocument();
  });
});
