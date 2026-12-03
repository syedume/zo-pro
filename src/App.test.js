import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('Zomato application tests', () => {
  test('application renders successfully', () => {
    render(<App />);

    const elements = screen.getAllByText(/zomato/i);

    expect(elements.length).toBeGreaterThan(0);
  });
});