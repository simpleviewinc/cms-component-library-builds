import React from 'react';
import { format as formatDate } from 'date-fns';
import {
	faArrowRight,
	faCalendar,
	faClose,
} from '@fortawesome/pro-regular-svg-icons';
import { faCheck, faTrashCan } from '@fortawesome/pro-solid-svg-icons';
import type { LEOFilter, LEOFilterGuestDropdown } from '../types';
import DatePicker from '../../DatePicker';
import Button from '../../Button';
import Icon from '../../Icon';
import ButtonGroup from '../../ButtonGroup';
import GuestCounter from '../../GuestCounter';
import usePopover from '../../../hooks/usePopover';
import styles from './GuestDropdownControl.module.css';

const GuestDropdownControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterGuestDropdown,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;

	const val = value as LEOFilterGuestDropdown['value'];
	const handler = onChange as LEOFilterGuestDropdown['onChange'];

	const [start, setStart] = React.useState(val?.startDate);
	const [end, setEnd] = React.useState(val?.endDate);
	const [count, setCount] = React.useState(val?.guestCount || 0);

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

	const handleClear = () => {
		const now = `${
			new Date().toISOString().split('T')[0]
		}T00:00:00`;
		setStart(now);
		setEnd(now);
	};

	const prevStart = React.useRef(start);
	const prevEnd = React.useRef(end);
	const prevCount = React.useRef(count);
	React.useEffect(() => {
		if (
			prevStart.current !== start ||
			prevEnd.current !== end ||
			prevCount.current !== count
		) {
			handler?.({
				startDate: start,
				endDate: end,
				guestCount: count,
			});
			prevStart.current = start;
			prevEnd.current = end;
			prevCount.current = count;
		}
	}, [start, end, count, handler]);

	return (
		<div className={styles['guest-dropdown']}>
			<span className={styles.bd}>
				<Button
					label={`Date range: ${start} through ${end}`}
					variant='secondaryGray'
					className={styles['trigger-button-date']}
					{...trigger}
				>
					<span
						className={`${styles['start-date']} ${styles['date-range']}`}
					>
						<Icon
							def={faCalendar}
							iconSize='sm'
							widthType='fixed'
						/>
						{!!start &&
							formatDate(
								new Date(
									`${start.split('T')[0]}T00:00:00`,
								),
								'MMM d',
							)}
					</span>
					<Icon
						def={faArrowRight}
						className={styles['date-arrow']}
						iconSize='sm'
						widthType='fixed'
					/>
					<span
						className={`${styles['end-date']} ${styles['date-range']}`}
					>
						<Icon
							def={faCalendar}
							iconSize='sm'
							widthType='fixed'
						/>
						{!!end &&
							formatDate(
								new Date(
									`${end.split('T')[0]}T00:00:00`,
								),
								'MMM d',
							)}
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
							popoverTarget={id}
						>
							<Icon
								def={faClose}
								iconSize='md'
								widthType='fixed'
							/>
						</Button>
					</div>
					<div className={styles['date-picker-wrapper']}>
						<DatePicker
							size='sm'
							startDate={start}
							endDate={end}
							setStartDate={setStart}
							setEndDate={setEnd}
							hideDateInputBoxes
							{...props?.datePicker}
						/>
						<ButtonGroup>
							<Button
								startIcon={{ def: faTrashCan }}
								onClick={handleClear}
							>
								Clear All
							</Button>
							<Button
								startIcon={{ def: faCheck }}
								popoverTarget={id}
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
				value={count}
				onValueChange={setCount}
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
				{...props?.guestCounter}
			/>
		</div>
	);
};

export default GuestDropdownControl;
