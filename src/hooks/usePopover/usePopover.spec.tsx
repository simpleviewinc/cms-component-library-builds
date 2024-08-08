import { renderHook, render, screen } from '@testing-library/react';
import React, { AriaAttributes } from 'react';
import usePopover from './usePopover';

type HTMLDivPopover = HTMLElement & {
	popover?: string;
	role?: AriaAttributes['aria-haspopup'];
};

describe('usePopover', () => {
	// should set the use ref
	it('should set refs for trigger and popover', async () => {
		const { result } = renderHook(() =>
			usePopover({
				position: 'bottom',
				gap: 5,
				dismiss: 'manual',
			}),
		);
		const [popover, trigger] = result.current;

		render(
			<div>
				<button
					{...trigger}
					data-testid='popover-trigger'
				>
					Test
				</button>
				<div
					{...popover}
					data-testid='popover-container'
				>
					This is a cool popover
				</div>
			</div>,
		);

		const triggerDiv = await screen.findByTestId('popover-trigger');
		const popoverDiv = await screen.findByTestId(
			'popover-container',
		);
		expect(triggerDiv).toBeTruthy();
		expect(popoverDiv).toBeTruthy();
	});

	it('should properly set trigger data attributes', () => {
		const { result } = renderHook(() =>
			usePopover({
				position: 'bottom',
				gap: 5,
				dismiss: 'manual',
			}),
		);

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const [popover, trigger] = result.current;

		expect(trigger).toBeTruthy();
		expect(trigger).not.toBeUndefined();
		expect(trigger['aria-haspopup']).toEqual('dialog');
		expect(trigger['aria-expanded']).toEqual(false);
	});

	it('should properly set popover data attributes', () => {
		const dismiss = 'manual';
		const { result } = renderHook(() =>
			usePopover({
				position: 'bottom',
				gap: 5,
				dismiss: 'manual',
			}),
		);

		const [popover] = result.current as unknown as [HTMLDivPopover];

		expect(popover.className).toEqual('popover');
		expect(popover.role).toEqual('dialog');
		expect(popover?.style?.position).toEqual('absolute');
		expect(popover?.style?.opacity).toEqual(0);
		expect(popover?.popover).toEqual(dismiss);
	});

	it('should return an id', () => {
		const { result } = renderHook(() =>
			usePopover({
				position: 'bottom',
				gap: 5,
				dismiss: 'manual',
			}),
		);

		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		const [popover, trigger, id] = result.current;

		expect(id).toBeTruthy();
		expect(id).not.toBeUndefined();
	});
});
