import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import LEOFilters from '../LEOFilters';
import { LEOFilter } from '../types';

expect.extend(toHaveNoViolations);

const filter: LEOFilter = {
	uiControl: 'textarea',
	title: 'Textarea',
	placeholder: 'Textarea...',
	label: 'Textarea',
	labelHidden: true,
	name: 'textarea',
	value: '',
};

describe('TextareaControl', () => {
	it('should fire onChange', async () => {
		const user = userEvent.setup();

		const onChange = jest.fn();

		render(<LEOFilters filters={[{ ...filter, onChange }]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Textarea.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		await user.type(
			screen.getByPlaceholderText(/Textarea.../i),
			'test',
		);

		expect(onChange).toHaveBeenCalledWith('t');
		expect(onChange).toHaveBeenCalledWith('te');
		expect(onChange).toHaveBeenCalledWith('tes');
		expect(onChange).toHaveBeenCalledWith('test');
		expect(onChange).toHaveBeenCalledTimes(4);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<LEOFilters filters={[filter]} />);

		await waitFor(
			() => {
				expect(
					screen.getByPlaceholderText(/Textarea.../i),
				).toBeInTheDocument();
			},
			{ timeout: 10000 },
		);

		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
