/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import NavItem from './NavItem';
import { navTree } from '../../utils/test-data/navigation/NavTestData';
import styles from './NavItem.module.css';
import { NavTreeType } from '../../types/navigation/NavigationType';

const restaurantNavItemAndAllDescendants = (() => {
	const baseItem = navTree[3];
	const returnArray = [baseItem.data];
	let children = baseItem.shownChildren || [];

	while (children.length) {
		const currentChildren = children;

		currentChildren.forEach((child) =>
			returnArray.push(child.data),
		);

		children = (() => {
			const array: NavTreeType[] = [];

			currentChildren.forEach((child) => {
				if (child.shownChildren)
					array.push(...child.shownChildren);
			});

			return array;
		})();
	}

	return returnArray;
})();

expect.extend(toHaveNoViolations);

describe('NavItem', () => {
	it('should render all nav items in tree', () => {
		render(
			<ul>
				<NavItem
					{...navTree[3]}
					data-testid='test-nav-item'
				/>
			</ul>,
		);
		const navItem = screen.getByTestId('test-nav-item');
		const navItems = [
			navItem,
			...Array.from(
				navItem.querySelectorAll(`.${styles['nav-item']}`),
			),
		];

		expect(
			navItems.length ===
				restaurantNavItemAndAllDescendants.length,
		).toBeTruthy();
	});

	it('should render custom "open" and "close" icons', () => {
		render(
			<ul>
				<NavItem
					{...navTree[3]}
					openIcon={{
						name: 'dinosaur',
						appearance: 'solid',
					}}
					closeIcon={{
						name: 'abacus',
						appearance: 'solid',
					}}
					data-testid='test-nav-item'
				/>
			</ul>,
		);
		const navItem = screen.getByTestId('test-nav-item');
		const openIconIsDinosaur =
			navItem
				.querySelector(`.${styles['open-icon']} svg`)
				?.getAttribute('data-icon') === 'dinosaur';
		const closeIconIsAbacus =
			navItem
				.querySelector(`.${styles['close-icon']} svg`)
				?.getAttribute('data-icon') === 'abacus';

		expect(openIconIsDinosaur).toBeTruthy();
		expect(closeIconIsAbacus).toBeTruthy();
	});

	it('should open a dropdown menu when the toggle button is clicked', async () => {
		render(
			<ul>
				<NavItem
					{...navTree[3]}
					data-testid='test-nav-item'
				/>
			</ul>,
		);
		const navItem = screen.getByTestId('test-nav-item');
		const user = userEvent.setup();
		const dropdownToggle = navItem.querySelector(
			`.${styles['dropdown-toggle']}`,
		) as HTMLButtonElement;
		const dropdown = navItem.querySelector(
			`#${dropdownToggle.getAttribute('aria-controls')}`,
		) as HTMLDivElement;

		await user.click(dropdownToggle);

		await waitFor(() => {
			expect(dropdown).toBeVisible();
		});
	});

	it('should close a dropdown when the toggle button is clicked and the dropdown is already open', async () => {
		render(
			<ul>
				<NavItem
					{...navTree[3]}
					data-testid='test-nav-item'
				/>
			</ul>,
		);
		const navItem = screen.getByTestId('test-nav-item');
		const user = userEvent.setup();
		const dropdownToggle = navItem.querySelector(
			`.${styles['dropdown-toggle']}`,
		) as HTMLButtonElement;

		await user.click(dropdownToggle);
		await user.click(dropdownToggle);

		await waitFor(() => {
			expect(
				dropdownToggle.classList.contains(styles.active),
			).toBeFalsy();
		});
	});

	it('should close all descendant dropdowns when the top-level toggle is clicked', async () => {
		render(
			<ul>
				<NavItem
					{...navTree[3]}
					data-testid='test-nav-item'
				/>
			</ul>,
		);
		const navItem = screen.getByTestId('test-nav-item');
		const user = userEvent.setup();
		const dropdownToggleLevel1 = navItem.querySelector(
			`.${styles['dropdown-toggle']}`,
		) as HTMLButtonElement;
		const dropdownLevel1 = navItem.querySelector(
			`#${dropdownToggleLevel1.getAttribute('aria-controls')}`,
		) as HTMLDivElement;
		const dropdownLevel2 = dropdownLevel1.querySelector(
			`.${styles['dropdown-menu']}`,
		) as HTMLDivElement;
		const dropdownToggleLevel2 = navItem.querySelector(
			`[aria-controls="${dropdownLevel2.id}"]`,
		) as HTMLButtonElement;
		const dropdownLevel3 = dropdownLevel2.querySelector(
			`.${styles['dropdown-menu']}`,
		) as HTMLDivElement;
		const dropdownToggleLevel3 = navItem.querySelector(
			`[aria-controls="${dropdownLevel3.id}"]`,
		) as HTMLButtonElement;

		await user.click(dropdownToggleLevel1);
		await user.click(dropdownToggleLevel2);
		await user.click(dropdownToggleLevel3);
		await user.click(dropdownToggleLevel1);

		await waitFor(() => {
			const dropdownToggle1Inactive =
				!dropdownToggleLevel1.classList.contains(styles.active);
			const dropdownToggle2Inactive =
				!dropdownToggleLevel2.classList.contains(styles.active);
			const dropdownToggle3Inactive =
				!dropdownToggleLevel3.classList.contains(styles.active);

			expect(
				dropdownToggle1Inactive &&
					dropdownToggle2Inactive &&
					dropdownToggle3Inactive,
			).toBeTruthy();
		});
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<ul>
				<NavItem {...navTree[0]} />
			</ul>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
