/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { SVComponentWithChildren } from '../../types/shared';
import Lightbox from './Lightbox';
import LightboxButton from '../LightboxButton';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('Lightbox', () => {
	const Demo = ({ children }: SVComponentWithChildren) => {
		const [lightBoxOpen, setLightBoxOpen] = useState<
			boolean | boolean[]
		>(false);
		return (
			<>
				<LightboxButton
					data-testid='lightbox-btn'
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
				>
					Open Lightbox
				</LightboxButton>
					{children}
				<Lightbox
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
					data-testid='lightbox'
				>
					{children}
				</Lightbox>
			</>
		);
	};
	it('renders children correctly', async () => {
		render(
			<Demo>
				<p>I should be rendered in a Lightbox</p>
			</Demo>,
		);
		expect(
			screen.getAllByText('I should be rendered in a Lightbox')
				.length,
		).toBe(2);
	});
	it('adds open class when clicked', async () => {
		const user = userEvent.setup();
		render(
			<Demo>
				<p>I should be rendered in a Lightbox</p>
			</Demo>,
		);
		await user.click(screen.getByTestId('lightbox-btn'));
		expect(screen.getByTestId('lightbox')).toHaveClass('open');
	});
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Demo>
				<p>I should be rendered in a Lightbox</p>
			</Demo>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
