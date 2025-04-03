/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import JumplistItem from './JumplistItem';
import { slugify } from '../../lib/urlLib';

expect.extend(toHaveNoViolations);

describe('JumplistItem', () => {
	it('should display the title and content', () => {
		render(
			<JumplistItem title='test-title'>
				<p>test-content</p>
			</JumplistItem>,
		);

		expect(screen.getByText('test-title')).toBeVisible();
		expect(screen.getByText('test-content')).toBeVisible();
	});

	it('should applied the slugified title as an ID for link targets', () => {
		const title = 'A Title That Looks Real!?';
		render(
			<JumplistItem
				data-testid='jumplist-item'
				title={title}
			>
				<p>content</p>
			</JumplistItem>,
		);

		expect(screen.getByTestId('jumplist-item').id).toBe(
			slugify(title),
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<JumplistItem title='test' />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
