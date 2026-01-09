import React, { forwardRef, useState } from 'react';
import { faClose, faUser } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import Icon from '../Icon';
import { usePopover } from '../../hooks';
import { PopoverArgs } from '../../hooks/usePopover/usePopover';
import styles from './GuestCounter.module.css';

export type GuestCounterProps = {
	/**
	 * Maximum value of the counter
	 */
	maxValue?: number;
	/**
	 * Initial value of the counter
	 */
	value?: number;
	/**
	 * Function to be called when the value is updated.
	 */
	onValueChange?: (target: number) => void;
	/**
	 * Allows the position of the counter popover to be adjusted.
	 */
	popoverPositionArgs?: PopoverArgs;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The GuestCounter component is a simple counter component that displays a number and allows the user to increment or decrement the number.
 */
const GuestCounter = forwardRef<HTMLDivElement, GuestCounterProps>(
	function GuestCounter(
		{
			maxValue = 99,
			value = 1,
			onValueChange,
			className = '',
			popoverPositionArgs = undefined,
			...args
		},
		ref,
	) {
		const [popover, trigger, PopoverStyles, id] = usePopover<
			HTMLElement,
			HTMLElement
		>(
			popoverPositionArgs !== undefined
				? {
						...popoverPositionArgs,
				  }
				: {
						placement: {
							anchor: 'relative',
							position: 'bottom',
							alignment: 'end',
							gap: 12,
						},
				  },
		);

		const [valueState, setValueState] = useState<number>(value);

		const classes = getClasses({
			classes: ['guest-counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		function handleClick(newValue: number) {
			setValueState(newValue);
			onValueChange?.(newValue);
		}

		return (
			<ErrorBoundary name='GuestCounter'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					<Button
						label={`Click to update number of guests. Currently ${valueState} ${
							valueState === 1 ? 'guest' : 'guests'
						}.`}
						variant='secondaryGray'
						className={styles['trigger-button']}
						{...trigger}
					>
						<Icon
							def={faUser}
							iconSize='sm'
							widthType='fixed'
						/>
						{valueState}
					</Button>
					<div
						{...popover}
						aria-label='Guest counter'
					>
						<PopoverStyles />
						<div className={styles['popover-header']}>
							<Text
								variant='textMd'
								weight='medium'
							>
								Guests
							</Text>
							<Button
								className={styles['close-button']}
								size='medium'
								variant='secondaryGray'
								aria-label='Close'
								popovertarget={id}
							>
								<Icon
									def={faClose}
									iconSize='md'
									widthType='fixed'
								/>
							</Button>
						</div>
						<Counter
							minValue={1}
							maxValue={maxValue}
							value={value}
							onValueChange={handleClick}
							allowDecimals={false}
							aria-label={`Guest counter: ${valueState} guest${
								valueState !== 1 ? 's' : ''
							}`}
							aria-relevant='all'
						/>
						<Button
							className={styles['update-button']}
							label='Update'
							variant='secondaryGray'
							size='small'
							data-popover-last-button
							popovertarget={id}
						>
							Update
						</Button>
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default GuestCounter;
