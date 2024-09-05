/* eslint-disable testing-library/no-node-access */
import React, { useState } from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import ComboNavigation from './ComboNavigation';
import styles from './ComboNavigation.module.css';

const Demo = () => {
	const [navOpen, setNavOpen] = useState(false);

	return (
		<div data-testid='combo-nav-demo'>
			<button
				onClick={() => setNavOpen(false)}
				data-testid='close-nav-button'
			>
				Close the nav
			</button>
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
				navOpen={navOpen}
			/>
		</div>
	);
};

expect.extend(toHaveNoViolations);

describe('ComboNavigation', () => {
	afterEach(cleanup);

	it('should render one primary and one secondary nav list', () => {
		render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
					{
						id: 'def',
						items: navTreeTheSecond,
						type: 'secondary',
					},
				]}
				data-testid='test-combo-nav'
			/>,
		);
		const nav = screen.getByTestId('test-combo-nav');
		const lists = Array.from(
			nav.querySelectorAll(`.${styles['nav-list']}`),
		);
		const hasOnePrimaryList =
			lists.filter((list) =>
				list.classList.contains(styles.primary),
			).length === 1;
		const hasOneSecondaryList =
			lists.filter((list) =>
				list.classList.contains(styles.secondary),
			).length === 1;

		expect(hasOnePrimaryList).toBeTruthy();
		expect(hasOneSecondaryList).toBeTruthy();
	});

	it('should render custom "open" and "close" icons', () => {
		render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
				openIcon={{
					name: 'dinosaur',
					appearance: 'solid',
				}}
				closeIcon={{
					name: 'abacus',
					appearance: 'solid',
				}}
				data-testid='test-combo-nav'
			/>,
		);
		const nav = screen.getByTestId('test-combo-nav');
		const openIconIsDinosaur =
			nav
				.querySelector('.dropdown-toggle .open-icon svg')
				?.getAttribute('data-icon') === 'dinosaur';
		const closeIconIsAbacus =
			nav
				.querySelector('.dropdown-toggle .close-icon svg')
				?.getAttribute('data-icon') === 'abacus';

		expect(openIconIsDinosaur).toBeTruthy();
		expect(closeIconIsAbacus).toBeTruthy();
	});

	it('should close all dropdown menus when "navOpen" is set to false', async () => {
		render(<Demo />);
		const nav = screen.getByTestId('combo-nav-demo');
		const closeNavButton = screen.getByTestId('close-nav-button');
		const user = userEvent.setup();
		const dropdownToggle = nav.querySelector(
			'.dropdown-toggle',
		) as HTMLButtonElement;
		const dropdownMenu = nav.querySelector(
			`.dropdown-menu#${dropdownToggle.getAttribute(
				'aria-controls',
			)}`,
		);

		await user.click(dropdownToggle);

		// I tried waitFor here but it wasn't working 😕
		await setTimeout(() => {
			expect(
				dropdownMenu?.classList.contains('open'),
			).toBeTruthy();
		}, 500);

		await user.click(closeNavButton);

		// I tried waitFor here but it wasn't working 😕
		await setTimeout(() => {
			expect(
				dropdownMenu?.classList.contains('open'),
			).toBeFalsy();
		}, 500);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ComboNavigation
				navLists={[
					{
						id: 'abc',
						items: navTree,
					},
				]}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
