/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AvatarGroup, { type AvatarGroupProps } from './AvatarGroup';
import { image } from '../../utils/test-data/Widgets/image';
import { transformWidgetImagetoMediaType } from '../Avatar/Avatar.stories';

expect.extend(toHaveNoViolations);

const defaultSVG = (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='28'
		height='28'
		viewBox='0 0 28 28'
		fill='none'
	>
		<path
			d='M23.3334 24.5C23.3334 22.8718 23.3334 22.0578 23.1325 21.3953C22.68 19.9039 21.5129 18.7367 20.0214 18.2843C19.359 18.0833 18.5449 18.0833 16.9167 18.0833H11.0834C9.45526 18.0833 8.64118 18.0833 7.97875 18.2843C6.48728 18.7367 5.32013 19.9039 4.86769 21.3953C4.66675 22.0578 4.66675 22.8718 4.66675 24.5M19.2501 8.75C19.2501 11.6495 16.8996 14 14.0001 14C11.1006 14 8.75008 11.6495 8.75008 8.75C8.75008 5.85051 11.1006 3.5 14.0001 3.5C16.8996 3.5 19.2501 5.85051 19.2501 8.75Z'
			stroke='#475467'
			strokeWidth='2.33333'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

const avatarGroupProps: AvatarGroupProps = {
	headerText: 'Jeff Goldblum',
	subHeaderText: 'Feb. 13, 2025',
	avatarData: {
		avatarAsset: transformWidgetImagetoMediaType(image, 'xl'),
		avatarSize: 'xl',
		avatarDefaultAsset: defaultSVG,
		'aria-label': 'Avatar',
	},
	link: { url: '/profile', target: '_blank' },
	sizeVariant: 'md',
};

describe('AvatarGroup', () => {
	it('renders an avatar group with header and sub-header text', () => {
		render(<AvatarGroup {...avatarGroupProps} />);
		const avatarGroupHeader = screen.getByText(
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			avatarGroupProps.headerText!,
		);
		const avatarGroupSubHeader = screen.getByText(
			// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
			avatarGroupProps.subHeaderText!,
		);
		expect(avatarGroupHeader).toBeVisible();
		expect(avatarGroupSubHeader).toBeVisible();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<AvatarGroup {...avatarGroupProps} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
