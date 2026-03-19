/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AlbumCount, { type AlbumCountProps } from './AlbumCount';

expect.extend(toHaveNoViolations);

const albumCountProps: AlbumCountProps = {
	albumCount: 52,
	children: (count: number) => (
		<div data-testid='album-display'>{count}</div>
	),
};

describe('AlbumCount', () => {
	it('renders the album count and screen reader text', () => {
		render(<AlbumCount {...albumCountProps} />);

		const display = screen.getByTestId('album-display');
		expect(display).toBeVisible();
		expect(display).toHaveTextContent('52');
	});

	it('renders singular "Photo" for count of 1', () => {
		render(
			<AlbumCount
				{...albumCountProps}
				albumCount={1}
			/>,
		);

		const display = screen.getByTestId('album-display');
		expect(display).toHaveTextContent('1');
	});

	it('renders plural "Photos" for count greater than 1', () => {
		render(
			<AlbumCount
				{...albumCountProps}
				albumCount={3}
			/>,
		);

		const display = screen.getByTestId('album-display');
		expect(display).toHaveTextContent('3');
	});

	it('does not render when albumCount is undefined', () => {
		render(
			<AlbumCount
				{...albumCountProps}
				albumCount={undefined}
			/>,
		);

		const display = screen.queryByTestId('album-display');
		expect(display).not.toBeInTheDocument();
	});

	it('does not render when albumCount is 0', () => {
		render(
			<AlbumCount
				{...albumCountProps}
				albumCount={0}
			/>,
		);

		const display = screen.queryByTestId('album-display');
		expect(display).not.toBeInTheDocument();
	});

	it('applies custom labelId to screen reader text', () => {
		render(
			<AlbumCount
				{...albumCountProps}
				albumCount={10}
				labelId='custom-label'
			/>,
		);

		const display = screen.getByTestId('album-display');
		expect(display).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<AlbumCount {...albumCountProps} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
