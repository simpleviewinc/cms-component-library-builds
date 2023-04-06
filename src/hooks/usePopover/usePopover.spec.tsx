import { render, screen } from '@testing-library/react';
import React from 'react';
import usePopover from './usePopover';

describe('usePopover', () => {
	it('should render a popover in the DOM', () => {
		const C = () => {
			const popver = usePopover({
				current: document.createElement('button'),
			});
			return <div>{popver(<div>hello world</div>)}</div>;
		};
		render(<C />);

		expect(screen.getByText('hello world')).toBeInTheDocument();
	});
});
