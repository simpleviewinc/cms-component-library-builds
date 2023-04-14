import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import useExpander from './useExpander';

describe('useExpander', () => {
	type NodeWidth = Pick<HTMLElement, 'offsetHeight'>;

	const setMockRefElement = (node: NodeWidth): void => {
		const mockRef = {
			get current() {
				return node;
			},
			/* eslint-disable @typescript-eslint/no-empty-function */
			set current(_value) {},
		};

		jest.spyOn(React, 'useRef').mockReturnValue(mockRef);
	};

	setMockRefElement({ offsetHeight: 200 });

	type DemoProps = {
		defaultOpen?: boolean;
		initialHeight?: number;
	};

	const Demo = ({
		defaultOpen = false,
		initialHeight = 0,
	}: DemoProps) => {
		const { ref, open, height, handleExpanderClick } =
			useExpander(defaultOpen);

		const contentContainer = {
			height: '200px',
			backgroundColor: 'red',
		};

		return (
			<div className='expand-example'>
				<div
					className='animated-container'
					style={{
						overflow: 'hidden',
						transition: 'height 300ms ease-in-out',
						height: open ? height : initialHeight,
					}}
					data-testid='animated-container'
				>
					<div
						ref={ref as React.RefObject<HTMLDivElement>}
						className='content-container'
						style={contentContainer}
						data-testid='content-container'
						aria-hidden
					/>
				</div>
				<button
					onClick={() => handleExpanderClick()}
					data-testid='button'
				>
					{open ? 'close' : 'open'}
				</button>
			</div>
		);
	};

	it('should default to closed', async () => {
		render(<Demo />);
		expect(screen.getByTestId('animated-container')).toHaveStyle(
			'height: 0px',
		);
	});
	it('should default open when defaultOpen prop is passed', async () => {
		render(<Demo defaultOpen />);
		expect(screen.getByTestId('animated-container')).toHaveStyle(
			'height: 200px',
		);
	});
	it('should expand to the height variable when button is clicked', async () => {
		const user = userEvent.setup();
		render(<Demo />);
		await user.click(screen.getByTestId('button'));
		expect(screen.getByTestId('animated-container')).toHaveStyle(
			'height: 200px',
		);
	});
	it('should collapse when the button is clicked again', async () => {
		const user = userEvent.setup();
		render(<Demo />);
		await user.click(screen.getByTestId('button'));
		await user.click(screen.getByTestId('button'));
		expect(screen.getByTestId('animated-container')).toHaveStyle(
			'height: 0px',
		);
	});
});
