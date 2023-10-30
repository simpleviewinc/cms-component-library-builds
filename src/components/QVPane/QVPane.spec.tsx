import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { SVComponentWithChildren } from '../../types/shared';
import QVPane from './QVPane';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('QVPane', () => {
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
					<h5>Click me, I open a QV Pane</h5>
					<button
						aria-label='Open Quickview Modal'
						style={{
							background: 'none',
							position: 'absolute',
							top: '0',
							bottom: '0',
							left: '0',
							right: '0',
							zIndex: '5',
						}}
						data-testid='qv-btn'
						onClick={() => setLightBoxOpen(true)}
					/>
					{children}
				</div>
				<QVPane
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
					data-testid='qv-pane'
				>
					{children}
				</QVPane>
			</>
		);
	};
	it('renders children correctly', async () => {
		render(
			<Demo>
				<p>I should be rendered in a QV Pane</p>
			</Demo>,
		);
		expect(
			screen.getAllByText('I should be rendered in a QV Pane')
				.length,
		).toBe(2);
	});
	it('adds open class when clicked', async () => {
		const user = userEvent.setup();
		render(
			<Demo>
				<p>I should be rendered in a QV Pane</p>
			</Demo>,
		);
		await user.click(screen.getByTestId('qv-btn'));
		expect(screen.getByTestId('qv-pane')).toHaveClass('open');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Demo>
				<p>I should be rendered in a QV Pane</p>
			</Demo>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
