import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';

import ErrorBoundary, {
	nestedErrorBoundaryEventName,
} from './ErrorBoundary';
import Button from '../Button';
import ErrorTestComponent from './ErrorTestComponent';

describe('ErrorBoundary', () => {
	jest.spyOn(console, 'error').mockImplementation(() => jest.fn());

	it('should show the default error message', async () => {
		const user = userEvent.setup();

		render(
			<ErrorBoundary>
				<ErrorTestComponent />
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		expect(
			screen.getByText(
				'Uh-Oh... A peice of content did not render.',
			),
		).toBeInTheDocument();
	});

	it('should show the provided fallback component', async () => {
		const user = userEvent.setup();

		render(
			<ErrorBoundary fallback={<p>fallbackComponent</p>}>
				<ErrorTestComponent />
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		expect(
			screen.getByText('fallbackComponent'),
		).toBeInTheDocument();
	});

	it('should bubble up to the highest error boundary in the component tree', async () => {
		const user = userEvent.setup();

		const dispatchEventSpy = jest.spyOn(document, 'dispatchEvent');

		render(
			<ErrorBoundary name='Parent error boundary'>
				<p>Parent content</p>
				<ErrorBoundary name='Intermediate error boundary'>
					<p>Intermediate content</p>
					<ErrorBoundary name='Child error boundary'>
						<p>Child content</p>
						<ErrorTestComponent />
					</ErrorBoundary>
				</ErrorBoundary>
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		await waitFor(() => {
			expect(dispatchEventSpy).toHaveBeenCalledWith(
				expect.any(Event),
			);
		});

		expect(dispatchEventSpy.mock.calls[0][0].type).toBe(
			nestedErrorBoundaryEventName,
		);
	});

	// it('should not bubble up if propagate is set to "self"', async () => {
	// 	const user = userEvent.setup();

	// 	render(
	// 		<ErrorBoundary name='Parent error boundary'>
	// 			<p>Parent content</p>
	// 			<ErrorBoundary
	// 				propagate='self'
	// 				name='Intermediate error boundary'
	// 			>
	// 				<p>Intermediate content</p>
	// 				<ErrorBoundary name='Child error boundary'>
	// 					<p>Child content</p>
	// 					<ErrorTestComponent />
	// 				</ErrorBoundary>
	// 			</ErrorBoundary>
	// 		</ErrorBoundary>,
	// 	);

	// 	await user.click(screen.getByText('Throw an error'));

	// 	await waitFor(() => {
	// 		expect(
	// 			screen.queryByText('Child content'),
	// 		).not.toBeInTheDocument();
	// 	});
	// 	await waitFor(() => {
	// 		expect(
	// 			screen.queryByText('Intermediate content'),
	// 		).not.toBeInTheDocument();
	// 	});
	// 	await waitFor(() => {
	// 		expect(
	// 			screen.getByText('Parent content'),
	// 		).toBeInTheDocument();
	// 	});
	// });

	// it('should ignore child errors if propagate is set to "child"', async () => {
	// 	const user = userEvent.setup();

	// 	render(
	// 		<ErrorBoundary name='Parent error boundary'>
	// 			<p>Parent content</p>
	// 			<ErrorBoundary
	// 				propagate='child'
	// 				name='Intermediate error boundary'
	// 			>
	// 				<p>Intermediate content</p>
	// 				<ErrorBoundary name='Child error boundary'>
	// 					<p>Child content</p>
	// 					<ErrorTestComponent />
	// 				</ErrorBoundary>
	// 			</ErrorBoundary>
	// 		</ErrorBoundary>,
	// 	);

	// 	await user.click(screen.getByText('Throw an error'));

	// 	await waitFor(() => {
	// 		expect(
	// 			screen.queryByText('Child content'),
	// 		).not.toBeInTheDocument();
	// 	});
	// 	await waitFor(() => {
	// 		expect(
	// 			screen.getByText('Intermediate content'),
	// 		).toBeInTheDocument();
	// 	});
	// 	await waitFor(() => {
	// 		expect(
	// 			screen.getByText('Parent content'),
	// 		).toBeInTheDocument();
	// 	});
	// });

	it('should not interfere with forward refs on child components', async () => {
		const ref = React.createRef<HTMLButtonElement>();
		render(<Button ref={ref}>test</Button>);

		await waitFor(() => {
			expect(ref.current).toBeInTheDocument();
		});
	});
});
