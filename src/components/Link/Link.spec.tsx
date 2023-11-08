import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import Link from './Link';
import WrapLink from './WrapLink';
import { LinkButtonStyleVariants } from '../../types/link-button';

expect.extend(toHaveNoViolations);

describe('Link', () => {
	it('should render w/ children', () => {
		const children = 'I am Link!';

		render(<Link to={{ url: '/' }}>{children}</Link>);

		expect(screen.getByText(children)).toBeInTheDocument();
	});

	it('should handle target attribute hierarchy correctly', async () => {
		render(
			<Link
				target='_blank'
				to={{ url: '/', target: '_self' }}
			>
				Test Link
			</Link>,
		);

		const link = screen.getByText('Test Link');
		expect(link).toHaveAttribute('target', '_blank');
	});

	it('should add an href to both anchors and next/link', () => {
		render(
			<>
				<Link
					to={{ url: 'https://simpleviewinc.com' }}
					data-testid='external'
				>
					External
				</Link>
				<Link
					to={{ url: '/internal' }}
					data-testid='internal'
				>
					Internal
				</Link>
			</>,
		);

		const external = screen.getByTestId('external');
		const internal = screen.getByTestId('internal');

		expect(external).toHaveAttribute(
			'href',
			'https://simpleviewinc.com',
		);
		expect(internal).toHaveAttribute('href', '/internal');
	});

	it('should apply the variant prop', () => {
		const variants = Object.keys(
			LinkButtonStyleVariants,
		) as (keyof typeof LinkButtonStyleVariants)[];

		render(
			<>
				{variants.map((variant) => (
					<Link
						variant={variant}
						data-testid={variant}
						key={variant}
						to={{ url: '/' }}
					>
						test
					</Link>
				))}
			</>,
		);

		variants.forEach((variant) => {
			const btn = screen.getByTestId(variant);
			expect(btn).toHaveClass(LinkButtonStyleVariants[variant]);
		});
	});

	it('should apply the onClick prop', async () => {
		const onClick = jest.fn();
		const user = userEvent.setup();

		render(
			<Link
				to={{ url: '/' }}
				onClick={onClick}
			>
				test
			</Link>,
		);
		await user.click(screen.getByRole('link'));

		expect(onClick).toHaveBeenCalled();
	});

	it('should apply the className prop', () => {
		const classes = ['text-class1', 'text-class2'];
		const className = classes.join(' ');

		render(
			<Link
				to={{ url: '/' }}
				className={className}
			>
				test
			</Link>,
		);

		expect(screen.getByRole('link')).toHaveClass(classes[0]);
		expect(screen.getByRole('link')).toHaveClass(classes[1]);
	});

	it('should not add undefined to the className prop', () => {
		const className = 'test-class';

		render(
			<Link
				to={{ url: '/' }}
				className={className}
			>
				test
			</Link>,
		);

		expect(screen.getByRole('link')).not.toHaveClass('undefined');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Link
				target='_blank'
				to={{ url: '/', target: '_self' }}
			>
				Test Link
			</Link>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});

describe('WrapLink', () => {
	it('should render an anchor tag when provided a link object', () => {
		render(
			<WrapLink
				link={{
					url: '/',
				}}
				data-testid='wrap-link-test'
			>
				stuff
			</WrapLink>,
		);
		const link = screen.getByTestId('wrap-link-test');
		expect(link.tagName === 'A').toBeTruthy();
	});

	it('should render a span tag when not provided a link', () => {
		render(<WrapLink data-testid='wrap-link-test'>stuff</WrapLink>);
		const link = screen.getByTestId('wrap-link-test');
		expect(link.tagName === 'SPAN').toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<WrapLink
				link={{
					url: '/',
				}}
				data-testid='wrap-link-test'
			>
				stuff
			</WrapLink>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
