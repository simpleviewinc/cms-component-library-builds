/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import ShareButton from './ShareButton';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('ShareButton', () => {
  it('should not have any testable a11y violations', async () => {
    const { container } = render(
      <ShareButton />,
    );
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});