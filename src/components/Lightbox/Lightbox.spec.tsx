/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SVComponentWithChildren } from '../../types/shared';
import Lightbox from './Lightbox';

jest.mock('react', () => {
	const originReact = jest.requireActual('react');
	const mUseRef = jest.fn();
	return {
		...originReact,
		useRef: mUseRef,
	};
});

describe('Lightbox', () => {
	const Demo = ({ children }: SVComponentWithChildren) => {
		const [lightBoxOpen, setLightBoxOpen] = useState(false);
		return (
			<>
				<div
					style={{
						width: '50%',
						height: '50%',
						margin: '5%',
					}}
				>
					<h5>{`Click me, I'm a Lightbox`}</h5>
					<button
						style={{
							background: 'none',
							position: 'absolute',
							top: '0',
							bottom: '0',
							left: '0',
							right: '0',
							zIndex: '5',
						}}
						data-testid='lightbox-btn'
						onClick={() => setLightBoxOpen(true)}
					/>
					{children}
				</div>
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
	it('renders when clicked', async () => {
		const user = userEvent.setup();
		render(
			<Demo>
				<p>I should be rendered in a Lightbox</p>
			</Demo>,
		);
		await user.click(screen.getByTestId('lightbox-btn'));
		expect(screen.getByTestId('lightbox')).toHaveClass('open');
	});
});
