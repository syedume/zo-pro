import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

describe('Zomato application tests', () => {
  test('application renders successfully', () => {
    const { container } = render(<App />);

    expect(container.firstChild).not.toBeNull();
  });
});