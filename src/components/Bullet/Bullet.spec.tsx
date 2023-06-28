import React from 'react';
import { render, screen } from '@testing-library/react';
import Bullet, { BulletProps } from './Bullet';

describe('Bullet', () => {
  it('renders a bullet with icon marker', () => {
    // Arrange
    const options: BulletProps = {
      marker: {
        name: 'umbrella-beach',
        appearance: 'solid',
      }
    };
    const queryOptions = {
      hidden: true,
    };
    // Act
    render(<Bullet {...options} data-testid='bullet-icon' />);
    // Assert
    expect(screen.getByRole('img', queryOptions)).toBeInTheDocument();
  });
  it('renders a bullet with text marker', () => {
    // Arrange
    const options: BulletProps = {
      marker: '3',
    };

    // Act
    render(<Bullet {...options} data-testid='bullet-text' />);
    // Assert
    expect(screen.getByTestId('bullet-text')).toHaveTextContent('3');
  });
});
