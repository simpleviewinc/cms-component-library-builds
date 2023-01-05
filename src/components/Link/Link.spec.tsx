import { render, screen } from '@testing-library/react';
import React from 'react';

import Link from './Link';

describe('Link', () => {
	it('renders children', () => {
		render(<Link to={{ url: '/' }}>Test Link</Link>);

		const link = screen.getByText('Test Link');
		expect(link).toBeInTheDocument();
	});

	it('handles target attribute', async () => {
		render(
			<Link to={{ url: '/', target: '_blank' }}>Test Link</Link>,
		);

		const link = screen.getByText('Test Link');
		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute('target', '_blank');
	});
});
