import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Counter from '../Counter';
import { Text } from '../Text';
import Button from '../Button';
import styles from './GuestCounter.module.css';
import IconButton from '../IconButton';
import { usePopover } from '../../hooks';

interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	popovertarget?: string;
}

export type GuestCounterProps = {
	/**
	 * Maximum value of the counter
	 */
	max?: string;
	/**
	 * Initial value of the counter
	 */
	value?: string;
	/**
	 * Function to be called when the update button is clicked.
	 */
	handleUpdate?: (target: string) => void;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The GuestCounter component is a simple counter component that displays a number and allows the user to increment or decrement the number.
 */
const GuestCounter = forwardRef<HTMLDivElement, GuestCounterProps>(
	function GuestCounter(
		{
			max = '99',
			value = '0',
			handleUpdate,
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

		const classes = getClasses({
			classes: ['guest-counter', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const [counterValue, setCounterValue] = React.useState(value);

		function handleClick(newValue: string) {
			setCounterValue(() => newValue);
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
						variant='secondaryGray'
						className={styles['trigger-button']}
						{...trigger}
					>
						{counterValue}
					</Button>
					<div {...popover}>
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
							max={max}
							value={counterValue}
							handleClick={handleClick}
						/>
						<Button
							className={styles['update-button']}
							label='Update'
							variant='secondaryGray'
							size='small'
							popovertarget={id}
							onClick={() => handleUpdate?.(counterValue)}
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
