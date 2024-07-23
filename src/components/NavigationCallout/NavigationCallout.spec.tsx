/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import NavigationCallout from './NavigationCallout';

expect.extend(toHaveNoViolations);

// TODO: Delete `userEvent` if not needed
// TODO: Delete all `TODO` comments in file.

describe('NavigationCallout', () => {
    it('should not have any testable a11y violations', async () => {
        const { container } = render(
            <NavigationCallout title='title' buttonLabel='buttonLabel' buttonUrl='buttonUrl' icon='icon' />,
        );
        const results = await axe(container);

        expect(results).toHaveNoViolations();
    });
});