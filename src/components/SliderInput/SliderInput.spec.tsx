/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SliderInput from './SliderInput';

expect.extend(toHaveNoViolations);

const sliderId = 'dual-slider';
const startName = 'start-name';
const endName = 'start-name';
const label = 'Slider Label';
const hint = 'Select a range';
const start = 3;
const end = 29;
const suffix = '%';
const prefix = '$';

jest.mock('./lib/SliderNumberInput', () =>
	jest.requireActual('./lib/SliderNumberInput'),
);

describe('SliderInput', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it('renders a slider component', () => {
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				data-testid='input-slider'
			/>,
		);

		const slider = document.querySelector('.slider-input');
		expect(slider).toBeInTheDocument();
	});

	it('should render the label hint text and label', () => {
		render(
			<SliderInput
				label={label}
				hint={hint}
				id={sliderId}
				startName={startName}
				endName={endName}
				data-testid='input-slider'
			/>,
		);
		expect(screen.getByText(label)).toBeInTheDocument();
		expect(screen.getByText(hint)).toBeInTheDocument();
	});

	it('should not render hint text or label', () => {
		render(
			<SliderInput
				label={label}
				showLabel={false}
				id={sliderId}
				startName={startName}
				endName={endName}
				data-testid='input-slider'
			/>,
		);
		expect(screen.getByText(label)).toHaveClass('sr-only');
		expect(screen.queryByText(hint)).not.toBeInTheDocument();
	});

	it('should not render a bottom label ot tooltip', () => {
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				startingValue={start}
				endingValue={end}
				suffix={suffix}
				variant='none'
				data-testid='input-slider'
			/>,
		);

		expect(
			screen.queryByText(`${start}${suffix}`),
		).not.toBeInTheDocument();
		expect(
			screen.queryByText(`${end}${suffix}`),
		).not.toBeInTheDocument();
	});

	it('should render floating tooltips', () => {
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				startingValue={start}
				endingValue={end}
				suffix={suffix}
				variant='top-floating'
				data-testid='input-slider'
			/>,
		);
		const slider = document.querySelector('.slider-input');
		expect(slider).toHaveClass('top-floating');
		expect(
			screen.getByText(`${start}${suffix}`),
		).toBeInTheDocument();
		expect(screen.getByText(`${end}${suffix}`)).toBeInTheDocument();
	});

	it('should render bottom labels', () => {
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				startingValue={start}
				endingValue={end}
				suffix={suffix}
				variant='bottom'
				data-testid='input-slider'
			/>,
		);

		const slider = document.querySelector('.slider-input');
		expect(slider).toHaveClass('bottom');
		expect(
			screen.getByText(`${start}${suffix}`),
		).toBeInTheDocument();
		expect(screen.getByText(`${end}${suffix}`)).toBeInTheDocument();
	});

	it('should apply the prefix and suffix props', () => {
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				startingValue={start}
				endingValue={end}
				suffix={suffix}
				prefix={prefix}
				variant='bottom'
				data-testid='input-slider'
			/>,
		);
		expect(
			screen.getByText(`${prefix}${start}${suffix}`),
		).toBeInTheDocument();
		expect(
			screen.getByText(`${prefix}${end}${suffix}`),
		).toBeInTheDocument();
	});

	it('should render min and max number inputs', async () => {
		const minText = 'MIN TEXT';
		const maxText = 'MAX TEXT';
		render(
			<SliderInput
				label={label}
				id={sliderId}
				startName={startName}
				endName={endName}
				startingValue={start}
				endingValue={end}
				minInputText={minText}
				maxInputText={maxText}
				showInputs
				variant='bottom'
				data-testid='input-slider'
			/>,
		);
		const minNumberInput = await screen.findByLabelText(minText);
		const maxNumberInput = await screen.findByLabelText(maxText);

		expect(minNumberInput).toBeInTheDocument();
		expect(minNumberInput).toHaveAttribute('value', `${start}`);
		expect(minNumberInput).toHaveAttribute('min', '0');
		expect(minNumberInput).toHaveAttribute('max', '100');

		expect(maxNumberInput).toBeInTheDocument();
		expect(maxNumberInput).toHaveAttribute('value', `${end}`);
		expect(maxNumberInput).toHaveAttribute('min', '0');
		expect(maxNumberInput).toHaveAttribute('max', '100');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SliderInput
				label={label}
				hint={hint}
				id={sliderId}
				startName={startName}
				endName={endName}
				data-testid='input-slider-a11y'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
