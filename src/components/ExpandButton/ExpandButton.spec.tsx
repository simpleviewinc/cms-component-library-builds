/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { faImages } from '@fortawesome/pro-solid-svg-icons';
import ExpandButton from './ExpandButton';

expect.extend(toHaveNoViolations);

describe('ExpandButton', () => {
	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ExpandButton
				icon={faImages}
				data-testid='test-button'
			>
				(52)
			</ExpandButton>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	it('should render a custom icon', () => {
		render(
			<ExpandButton
				icon={faImages}
				data-testid='test-button'
			>
				(52)
			</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');
		const icon = button.querySelector('.icon svg') as HTMLElement;

		expect(icon.dataset.icon === 'images').toBeTruthy();
	});

	it('should not render an icon if "icon" prop is omitted', () => {
		render(
			<ExpandButton data-testid='test-button'>(52)</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');
		const icon = button.querySelector('.icon');

		expect(icon).toBeNull();
	});

	it('should apply the "disabled" prop', () => {
		render(
			<ExpandButton
				icon={faImages}
				data-testid='test-button'
				disabled
			>
				(52)
			</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');

		expect(button).toBeDisabled();
	});

	it('should apply a custon click event listener', async () => {
		const onClick = jest.fn();
		const user = userEvent.setup();
		render(
			<ExpandButton
				icon={faImages}
				onClick={onClick}
				data-testid='test-button'
			>
				(52)
			</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');

		await user.click(button);

		expect(onClick).toHaveBeenCalled();
	});

	it('should use the default aria-label', () => {
		render(
			<ExpandButton
				icon={faImages}
				data-testid='test-button'
			>
				(52)
			</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');
		const label = button.getAttribute('aria-label');

		expect(label).toBe('expand content');
	});

	it('should use a custom aria-label', () => {
		render(
			<ExpandButton
				icon={faImages}
				aria-label='custom aria label'
				data-testid='test-button'
			>
				(52)
			</ExpandButton>,
		);
		const button = screen.getByTestId('test-button');
		const label = button.getAttribute('aria-label');

		expect(label).toBe('custom aria label');
	});
});
