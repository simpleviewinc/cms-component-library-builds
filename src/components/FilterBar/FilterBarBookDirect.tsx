import React, { forwardRef } from 'react';
import { format as formatDate } from 'date-fns';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import Icon from '../Icon';
import DatePicker from '../DatePicker';
import GuestCounter from '../GuestCounter';
import ButtonGroup from '../ButtonGroup';
import { usePopover } from '../../hooks';
import styles from './FilterBar.module.css';

export type FilterBarBookDirectProps = {
	/**
	 * The current start date if using the Book Direct variant. Should be an ISO 8601 string.
	 */
	startDate?: string;
	/**
	 * React state setter for the start date if using the Book Direct variant.
	 */
	setStartDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current end date if using the Book Direct variant. Should be an ISO 8601 string.
	 */
	endDate?: string;
	/**
	 * React state setter for the end date if using the Book Direct variant.
	 */
	setEndDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current guest count if using the Book Direct variant.
	 */
	guestCount?: number;
	/**
	 * React state setter for the gues count if using the Book Direct variant.
	 */
	onGuestCountChange?: (target: number) => void;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const FilterBarBookDirect = forwardRef<
	HTMLDivElement,
	FilterBarBookDirectProps
>(function FilterBar(
	{
		startDate: startDateArg,
		endDate: endDateArg,
		setStartDate,
		setEndDate,
		guestCount,
		onGuestCountChange,
		className = '',
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'book-direct-buttons',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const [popover, trigger, PopoverStyles, id] = usePopover<
		HTMLElement,
		HTMLButtonElement
	>({
		placement: [
			{
				anchor: 'viewport',
				block: 'relative',
				inline: 'center',
				gap: 12,
			},
			{
				anchor: 'relative',
				position: 'bottom',
				alignment: 'start',
				gap: 5,
				breakpoint: 62.5,
			},
		],
		dismiss: 'auto',
	});

	const startDate = startDateArg ? new Date(startDateArg) : undefined;
	const endDate = endDateArg ? new Date(endDateArg) : undefined;
	const handleClear = () => {
		if (setStartDate && setEndDate) {
			setStartDate(new Date().toISOString());
			setEndDate(new Date().toISOString());
		}
	};

	return (
		<div
			ref={ref}
			className={classes}
			{...args}
		>
			<span className={styles.bd}>
				<Button
					label={`Date range: ${startDate} through ${endDate}`}
					variant='secondaryGray'
					className={styles['trigger-button-date']}
					{...trigger}
				>
					<span
						className={`${styles['start-date']} ${styles['date-range']}`}
					>
						<Icon
							name='calendar'
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
						/>
						{startDate && formatDate(startDate, 'MMM d')}
					</span>
					<Icon
						className={styles['date-arrow']}
						name='arrow-right'
						appearance='regular'
						iconSize='sm'
						widthType='fixed'
					/>
					<span
						className={`${styles['end-date']} ${styles['date-range']}`}
					>
						<Icon
							name='calendar'
							appearance='regular'
							iconSize='sm'
							widthType='fixed'
						/>
						{endDate && formatDate(endDate, 'MMM d')}
					</span>
				</Button>
				<PopoverStyles />
				<div
					className={styles['date-popover']}
					{...popover}
					aria-label='Guest counter'
				>
					<div className={styles['popover-header']}>
						<Button
							className={styles['close-button']}
							size='medium'
							variant='secondaryGray'
							aria-label='Close'
							popovertarget={id}
						>
							<Icon
								name='close'
								appearance='regular'
								iconSize='md'
								widthType='fixed'
							/>
						</Button>
					</div>
					<div className={styles['date-picker-wrapper']}>
						<DatePicker
							size='sm'
							startDate={startDateArg}
							endDate={endDateArg}
							setStartDate={setStartDate}
							setEndDate={setEndDate}
							hideDateInputBoxes
						/>
						<ButtonGroup>
							<Button
								startIcon={{ name: 'trash-can' }}
								onClick={handleClear}
							>
								Clear All
							</Button>
							<Button
								startIcon={{ name: 'check' }}
								popovertarget={id}
								data-popover-last-button
							>
								Apply
							</Button>
						</ButtonGroup>
					</div>
				</div>
			</span>
			<GuestCounter
				className={styles['guest-counter']}
				value={guestCount}
				onValueChange={onGuestCountChange}
				popoverPositionArgs={{
					placement: [
						{
							anchor: 'viewport',
							block: 'relative',
							inline: 'center',
							gap: 12,
						},
						{
							anchor: 'relative',
							position: 'bottom',
							alignment: 'end',
							gap: 5,
							breakpoint: 62.5,
						},
					],
					dismiss: 'auto',
				}}
			/>
		</div>
	);
});

export default FilterBarBookDirect;
