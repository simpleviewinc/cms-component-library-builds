import React from 'react';
import type { LEOFilter, LEOFilterDateRange } from '../types';
import DatePicker from '../../DatePicker';

const DateRangeControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterDateRange,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;

	const val = value as LEOFilterDateRange['value'];
	const handler = onChange as LEOFilterDateRange['onChange'];

	const [start, setStart] = React.useState(val?.startDate);
	const [end, setEnd] = React.useState(val?.endDate);

	const prevStart = React.useRef(start);
	const prevEnd = React.useRef(end);
	React.useEffect(() => {
		if (prevStart.current !== start || prevEnd.current !== end) {
			handler?.({
				startDate: start,
				endDate: end,
			});
			prevStart.current = start;
			prevEnd.current = end;
		}
	}, [start, end, handler]);

	return (
		<DatePicker
			{...props}
			startDate={start}
			endDate={end}
			setStartDate={setStart}
			setEndDate={setEnd}
		/>
	);
};

export default DateRangeControl;
