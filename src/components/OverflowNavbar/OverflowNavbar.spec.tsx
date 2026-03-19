/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { faList } from '@fortawesome/pro-solid-svg-icons';
import OverflowNavbar, {
	type OverflowNavbarProps,
} from './OverflowNavbar';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';

expect.extend(toHaveNoViolations);

jest.mock('../../hooks/usePopover', () => () => [
	{ className: 'popover', role: 'dialog', popover: 'manual' },
	{ 'aria-haspopup': 'dialog', 'aria-expanded': false },
	'mock-id',
]);

const triggerButtonProps: OverflowNavbarProps['triggerButtonProps'] = {
	size: 'large',
	variant: 'primary',
	endIcon: {
		def: faList,
		iconSize: 'sm',
	},
	'aria-label': 'All Categories',
};
const triggerButtonText = 'All Categories';
const navLinkDescriptorText = 'Blog Categories:';

describe('OverflowNavbar', () => {
	it('should render a navbar with a descriptor', () => {
		render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				navLinkDescriptorText={navLinkDescriptorText}
			/>,
		);
		const title = screen.getByText(navLinkDescriptorText);
		expect(title).toBeTruthy();
	});

	it('should render an overflow trigger button', () => {
		render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				navLinkDescriptorText={navLinkDescriptorText}
			/>,
		);
		const button = screen.getByRole('button', {
			name: 'All Categories',
		});
		expect(button).toBeVisible();
	});

	it('should render popover links', async () => {
		const user = userEvent.setup();

		render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				navLinkDescriptorText={navLinkDescriptorText}
				triggerButtonText={triggerButtonText}
			/>,
		);
		const button = screen.getByRole('button', {
			name: triggerButtonText,
		});
		expect(button).toHaveAttribute('aria-haspopup', 'dialog');
		await user.click(button);

		const popover = screen.getByRole('dialog', {
			name: 'All Categories',
		});
		expect(popover).toBeInTheDocument();

		const linkTitle = popover.querySelectorAll('li');
		expect(linkTitle.length).toEqual(navCollectionTestData.length);
	});

	it('should render navlinks as hidden links', () => {
		render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				navLinkDescriptorText={navLinkDescriptorText}
				triggerButtonText={triggerButtonText}
			/>,
		);
		const ul = screen.getAllByRole('list')[0];

		const linkTitles = ul.querySelectorAll('li');
		linkTitles.forEach((link) => {
			expect(link).toHaveAttribute('aria-hidden', 'true');
		});
	});

	it('should render a navbar with a descriptor', () => {
		render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				navLinkDescriptorText={navLinkDescriptorText}
			/>,
		);
		const title = screen.getByText(navLinkDescriptorText);
		expect(title).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<OverflowNavbar
				navLinks={
					navCollectionTestData as OverflowNavbarProps['navLinks']
				}
				triggerButtonProps={triggerButtonProps}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
