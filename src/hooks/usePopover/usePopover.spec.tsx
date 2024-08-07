import { render, screen } from '@testing-library/react';
import React from 'react';
import usePopover from './usePopover';

describe('usePopover', () => {
	it('should render the popover', () => {
		render(
			<div>
				<button>Click me</button>
				<div {...usePopover()} />
			</div>,
		);

		expect(screen.getByRole('button')).toHaveAttribute(
			'popovertarget',
		);
		expect(screen.getByRole('dialog')).toHaveAttribute(
			'aria-haspopup',
		);
		expect(screen.getByRole('dialog')).toHaveAttribute(
			'aria-expanded',
		);
	});
});
