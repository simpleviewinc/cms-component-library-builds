/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { useToggle } from '../../hooks';
import NavMenuButton, { NavMenuButtonProps } from './NavMenuButton';
import styles from './NavMenuButton.module.css';

expect.extend(toHaveNoViolations);

type MenuButtonTestArgs = Omit<
	NavMenuButtonProps,
	'menuOpen' | 'setMenuOpen'
>;

describe('NavMenuButton', () => {
	const Demo = (args: MenuButtonTestArgs) => {
		const [menuOpen, setMenuOpen] = useToggle();

		return (
			<NavMenuButton
				menuOpen={menuOpen}
				setMenuOpen={setMenuOpen}
				{...args}
				data-testid='menu-button'
			/>
		);
	};

	it('should render a custom "openIcon" and "closeIcon', () => {
		render(
			<Demo
				openIcon={<span>test open icon</span>}
				closeIcon={<span>test close icon</span>}
			/>,
		);
		const button = screen.getByTestId('menu-button');
		const openIcon = button.querySelector(
			`.${styles['open-icon']}`,
		);
		const closeIcon = button.querySelector(
			`.${styles['close-icon']}`,
		);

		expect(openIcon).toHaveTextContent('test open icon');
		expect(closeIcon).toHaveTextContent('test close icon');
	});

	it('should hide "Menu" text if "hideMenuText" is set to true', () => {
		render(<Demo hideMenuText />);
		const button = screen.getByTestId('menu-button');
		const menuText = button.querySelector(
			`.${styles['menu-text']}`,
		);

		expect(menuText).toBeNull();
	});

	it('should apply the "disabled" attribute', () => {
		render(<Demo disabled />);
		const button = screen.getByTestId('menu-button');

		expect(button).toBeDisabled();
	});

	it('should apply a custom "aria-label"', () => {
		render(<Demo aria-label='custom aria label' />);
		const button = screen.getByTestId('menu-button');

		expect(
			button.getAttribute('aria-label') === 'custom aria label',
		).toBeTruthy();
	});

	it('should apply the default "aria-label"', () => {
		render(<Demo />);
		const button = screen.getByTestId('menu-button');

		expect(
			button.getAttribute('aria-label') ===
				'toggle navigation menu',
		).toBeTruthy();
	});

	it('should change all relevant state when clicked', async () => {
		const user = userEvent.setup();
		render(<Demo />);
		const button = screen.getByTestId('menu-button');

		await user.click(button);

		expect(
			button.getAttribute('aria-expanded') === 'true',
		).toBeTruthy();
		expect(button.classList.contains(styles.active)).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Demo />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
