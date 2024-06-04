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

	beforeEach(() => {
		jest.resetAllMocks();
	});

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
		const eventSpy = jest.fn();
		window.addEventListener(nestedErrorBoundaryEventName, eventSpy);

		render(
			<ErrorBoundary name='Test error boundary'>
				<ErrorTestComponent />
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		expect(eventSpy).toHaveBeenCalledWith(expect.any(Event));
		expect(eventSpy.mock.calls[0][0].type).toBe(
			nestedErrorBoundaryEventName,
		);

		window.removeEventListener(
			nestedErrorBoundaryEventName,
			eventSpy,
		);
	});

	it('should not bubble up if propagate is set to "self"', async () => {
		const user = userEvent.setup();
		const eventSpy = jest.fn();
		window.addEventListener(nestedErrorBoundaryEventName, eventSpy);

		render(
			<ErrorBoundary
				propagate='self'
				name='Test error boundary'
			>
				<ErrorTestComponent />
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		expect(eventSpy).toHaveBeenCalledTimes(0);

		window.removeEventListener(
			nestedErrorBoundaryEventName,
			eventSpy,
		);
	});

	it('should not bubble up if propagate is set to "child"', async () => {
		const user = userEvent.setup();
		const eventSpy = jest.fn();
		window.addEventListener(nestedErrorBoundaryEventName, eventSpy);

		render(
			<ErrorBoundary
				propagate='child'
				name='Test error boundary'
			>
				<ErrorTestComponent />
			</ErrorBoundary>,
		);

		await user.click(screen.getByText('Throw an error'));

		expect(eventSpy).toHaveBeenCalledTimes(0);

		window.removeEventListener(
			nestedErrorBoundaryEventName,
			eventSpy,
		);
	});

	it('should not interfere with forward refs on child components', async () => {
		const ref = React.createRef<HTMLButtonElement>();
		render(<Button ref={ref}>test</Button>);

		await waitFor(() => {
			expect(ref.current).toBeInTheDocument();
		});
	});
});
