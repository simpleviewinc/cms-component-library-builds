/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import RatePin from './RatePin';

expect.extend(toHaveNoViolations);

describe('RatePin', () => {
    it('should not have any testable a11y violations', async () => {
        const rate = 10;
        const { container } = render(
            <RatePin rate={rate} />,
        );
        const results = await axe(container);

        expect(results).toHaveNoViolations();
    });

    it('should apply the rates prop', () => {
        const rate = 234;
        render(
            <RatePin rate={rate} />
        );

        const results = screen.getByRole('button');
        expect(results.textContent).toContain(rate.toString());
    });
});
