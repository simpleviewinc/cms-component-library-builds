/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import NavCallsToAction from './NavCallsToAction';
import { Text } from '../Text';
import Link from '../Link';
import Icon from '../Icon';

expect.extend(toHaveNoViolations);

const children = (
	<>
		<Link
			to={{
				url: 'https://simpleviewinc.com',
				target: '_blank',
			}}
			size='xlarge'
			variant='primaryWhite'
		>
			Button CTA
		</Link>
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				gap: '6px',
			}}
		>
			<Icon
				name='cloud'
				appearance='regular'
			/>
			<Text
				as='span'
				variant='textMd'
				weight='medium'
				style={{
					color: 'var(--brand-300)',
				}}
			>
				75&deg;
			</Text>
		</div>
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				gap: '6px',
			}}
		>
			<Icon
				name='heart'
				appearance='regular'
			/>
			<Text
				as='span'
				variant='textMd'
				weight='medium'
				style={{
					color: 'var(--brand-300)',
				}}
			>
				13
			</Text>
		</div>
		<Icon
			name='search'
			appearance='regular'
		/>
	</>
);

describe('NavCallsToAction', () => {
	it('should render children', () => {
		render(
			<NavCallsToAction data-testid='test-nav-cta'>
				{children}
			</NavCallsToAction>,
		);
		const navCTA = screen.getByTestId('test-nav-cta');
		const ctaChildren = Array.from(navCTA.children);

		expect(ctaChildren.length === 4).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<NavCallsToAction />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
