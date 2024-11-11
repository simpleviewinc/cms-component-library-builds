import React from 'react';
import {
	fireEvent,
	render,
	screen,
	waitFor,
} from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	id: 'slider',
	uiControl: 'slider',
	title: 'Slider',
	label: 'Slider',
	showLabel: false,
	startName: 'start',
	endName: 'end',
	showInputs: true,
	prefix: '$',
	minInputText: 'Min Price',
	maxInputText: 'Max Price',
	value: {
		startingValue: 0,
		endingValue: 100,
	},
};

describe('SliderControl', () => {
	it('should fire onChange', async () => {
		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('group', {
						name: /Slider/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const sliderhandle = screen.getByRole('slider', {
			name: /Slider for the minimum/i,
		});

		fireEvent.change(sliderhandle, {
			target: { value: '3' },
		});

		await waitFor(
			() => {
				expect(onChange).toHaveBeenCalledWith({
					startingValue: 3,
					endingValue: 100,
				});
			},
			{ timeout: 10000 },
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByRole('group', {
						name: /Slider/i,
					}),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
