import { render, screen } from '@testing-library/react';
import React from 'react';

import Link from './Link';

describe('Link', () => {
	it('renders children', () => {
		render(<Link href='/'>Test Link</Link>);

		const link = screen.getByText('Test Link');
		expect(link).toBeInTheDocument();
	});

	it('handles target attribute', async () => {
		render(
			<Link
				target='_blank'
				href='/'
			>
				Test Link
			</Link>,
		);

		const link = screen.getByText('Test Link');
		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute('target', '_blank');
	});
});
