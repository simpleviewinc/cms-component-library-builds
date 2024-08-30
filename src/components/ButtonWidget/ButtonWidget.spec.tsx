/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ButtonWidget, { ButtonWidgetProps } from './ButtonWidget';
import styles from './ButtonWidget.module.css';

expect.extend(toHaveNoViolations);

const props: ButtonWidgetProps = {
	link: {
		to: {
			url: 'https://www.simpleviewinc.com/',
			target: '_blank',
		},
		variant: 'primary',
	},
	buttonText: 'Button',
};

describe('ButtonWidget', () => {
	it('should render a button, justified left', () => {
		render(
			<ButtonWidget
				{...props}
				data-testid='test-button-widget'
			/>,
		);
		const widget = screen.getByTestId('test-button-widget');
		const button = widget.querySelector(`.${styles.button}`);

		expect(widget).toHaveTextContent(props.buttonText);
		expect(widget.classList.contains('align-left')).toBeTruthy();
		expect(
			button?.getAttribute('href') === props.link.to.url,
		).toBeTruthy();
	});

	it('should center-justify the button', () => {
		render(
			<ButtonWidget
				{...props}
				alignment='center'
				data-testid='test-button-widget'
			/>,
		);
		const widget = screen.getByTestId('test-button-widget');

		expect(widget.classList.contains('align-center')).toBeTruthy();
	});

	it('should right-justify the button', () => {
		render(
			<ButtonWidget
				{...props}
				alignment='right'
				data-testid='test-button-widget'
			/>,
		);
		const widget = screen.getByTestId('test-button-widget');

		expect(widget.classList.contains('align-right')).toBeTruthy();
	});

	it('should render custom icons', () => {
		render(
			<ButtonWidget
				{...props}
				startIcon={{
					name: 'dinosaur',
				}}
				endIcon={{
					name: 'magnifying-glass',
				}}
				data-testid='test-button-widget'
			/>,
		);
		const widget = screen.getByTestId('test-button-widget');
		const startIconIsCorrect =
			widget
				.querySelector(`.${styles['start-icon']} svg`)
				?.getAttribute('data-icon') === 'dinosaur';
		const endIconIsCorrect =
			widget
				.querySelector(`.${styles['end-icon']} svg`)
				?.getAttribute('data-icon') === 'magnifying-glass';

		expect(startIconIsCorrect).toBeTruthy();
		expect(endIconIsCorrect).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ButtonWidget {...props} />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
