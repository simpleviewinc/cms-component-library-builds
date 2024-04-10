import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { SVComponentWithChildren } from '../../types/shared';
import FilterOverlay from './FilterOverlay';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('FilterOverlay', () => {
	const Demo = ({ children }: SVComponentWithChildren) => {
		const [lightBoxOpen, setLightBoxOpen] = useState<
			boolean | boolean[]
		>(false);
		return (
			<>
				<div
					style={{
						width: '50%',
						height: '50%',
						margin: '5%',
					}}
				>
					<h5>Filter</h5>
					<button
						aria-label='Open Filter Modal'
						style={{
							background: 'none',
							position: 'absolute',
							top: '0',
							bottom: '0',
							left: '0',
							right: '0',
							zIndex: '5',
						}}
						data-testid='filter-btn'
						onClick={() => setLightBoxOpen(true)}
					/>
					{children}
				</div>
				<FilterOverlay
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
					data-testid='filter-pane'
				>
					{children}
				</FilterOverlay>
			</>
		);
	};
	it('renders children correctly', async () => {
		render(
			<Demo>
				<p>I should be rendered in a Filter Pane</p>
			</Demo>,
		);
		expect(
			screen.getAllByText('I should be rendered in a Filter Pane')
				.length,
		).toBe(2);
	});
	it('adds open class when clicked', async () => {
		const user = userEvent.setup();
		render(
			<Demo>
				<p>I should be rendered in a Filter Pane</p>
			</Demo>,
		);
		await user.click(screen.getByTestId('filter-btn'));
		expect(screen.getByTestId('filter-pane')).toHaveClass('open');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Demo>
				<p>I should be rendered in a Filter Pane</p>
			</Demo>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
