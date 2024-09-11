import React, { forwardRef, useState } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import IconButton from '../IconButton';
import { usePopover } from '../../hooks';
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
			...args
		},
		ref,
	) {
		const [popover, trigger, id] = usePopover<
			HTMLElement,
			HTMLElement
		>({
			position: 'bottom',
			gap: 12,
			dismiss: 'auto',
			alignment: 'end',
		});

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
						startIcon={{
							appearance: 'regular',
							name: 'user',
						}}
						label='Trigger button'
						variant='secondaryGray'
						className={styles['trigger-button']}
						{...trigger}
					>
						{valueState}
					</Button>
					<div
						{...popover}
						aria-label='Guest counter'
					>
						<div className={styles['popover-header']}>
							<Text variant='textMd'>Guests</Text>
							<IconButton
								className={styles['close-button']}
								iconName='close'
								label='Close'
								variant='secondaryGray'
								popovertarget={id}
							/>
						</div>
						<Counter
							minValue={1}
							maxValue={maxValue}
							value={value}
							onValueChange={handleClick}
							setValue={setValueState}
							allowDecimals={false}
						/>
						<Button
							className={styles['update-button']}
							label='Update'
							variant='secondaryGray'
							size='small'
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
