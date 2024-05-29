import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';

import ErrorBoundary from './ErrorBoundary';
import Button from '../Button';

const ThrowError = () => {
	throw new Error('ErrorMessageString');
};

describe('ErrorBoundary', () => {
	jest.spyOn(console, 'error').mockImplementation(() => jest.fn());

	it('should show the default error message', () => {
		render(
			<ErrorBoundary>
				<ThrowError />
			</ErrorBoundary>,
		);
		expect(
			screen.getByText(
				'Uh-Oh... A peice of content did not render.',
			),
		).toBeInTheDocument();
	});

	it('should show the provided fallback component', () => {
		render(
			<ErrorBoundary fallback={<p>fallbackComponent</p>}>
				<ThrowError />
			</ErrorBoundary>,
		);
		expect(
			screen.getByText('fallbackComponent'),
		).toBeInTheDocument();
	});

	it('should bubble up to the highest error boundary in the component tree', async () => {
		render(
			<ErrorBoundary name='Parent error boundary'>
				Parent content
				<ErrorBoundary name='Intermediate error boundary'>
					Intermediate content
					<ErrorBoundary name='Child error boundary'>
						Child content
						<ThrowError />
					</ErrorBoundary>
				</ErrorBoundary>
			</ErrorBoundary>,
		);

		await waitFor(() => {
			expect(
				screen.queryByText('Child content'),
			).not.toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.queryByText('Intermediate content'),
			).not.toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.queryByText('Parent content'),
			).not.toBeInTheDocument();
		});
	});

	it('should not bubble up if propagate is set to "self"', async () => {
		render(
			<ErrorBoundary name='Parent error boundary'>
				Parent content
				<ErrorBoundary
					propagate='self'
					name='Intermediate error boundary'
				>
					Intermediate content
					<ErrorBoundary name='Child error boundary'>
						Child content
						<ThrowError />
					</ErrorBoundary>
				</ErrorBoundary>
			</ErrorBoundary>,
		);

		await waitFor(() => {
			expect(
				screen.queryByText('Child content'),
			).not.toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.queryByText('Intermediate content'),
			).not.toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.getByText('Parent content'),
			).toBeInTheDocument();
		});
	});

	it('should ignore child errors if propagate is set to "child"', async () => {
		render(
			<ErrorBoundary name='Parent error boundary'>
				Parent content
				<ErrorBoundary
					propagate='child'
					name='Intermediate error boundary'
				>
					Intermediate content
					<ErrorBoundary name='Child error boundary'>
						Child content
						<ThrowError />
					</ErrorBoundary>
				</ErrorBoundary>
			</ErrorBoundary>,
		);

		await waitFor(() => {
			expect(
				screen.queryByText('Child content'),
			).not.toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.getByText('Intermediate content'),
			).toBeInTheDocument();
		});
		await waitFor(() => {
			expect(
				screen.getByText('Parent content'),
			).toBeInTheDocument();
		});
	});

	it('should not interfere with forward refs on child components', async () => {
		const ref = React.createRef<HTMLButtonElement>();
		render(<Button ref={ref}>test</Button>);

		await waitFor(() => {
			expect(ref.current).toBeInTheDocument();
		});
	});
});
