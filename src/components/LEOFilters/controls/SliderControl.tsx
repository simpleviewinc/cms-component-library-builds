import React, { useEffect, useRef, useState } from 'react';
import type { LEOFilter, LEOFilterSlider } from '../types';
import SliderInput from '../../SliderInput';

const SearchControl = ({
	title: _title,
	uiControl: _uiControl,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterSlider,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;

	const defaultValue = value as LEOFilterSlider['value'];
	const handler = onChange as LEOFilterSlider['onChange'];
	const [startValue, setStartValue] = useState(
		defaultValue?.startingValue || 0,
	);
	const [endValue, setEndValue] = useState(
		defaultValue?.endingValue || 100,
	);

	const prevStartValue = useRef(startValue);
	const prevEndValue = useRef(endValue);
	useEffect(() => {
		if (
			prevStartValue.current !== startValue ||
			prevEndValue.current !== endValue
		) {
			handler?.({
				startingValue: startValue,
				endingValue: endValue,
			});
			prevStartValue.current = startValue;
			prevEndValue.current = endValue;
		}
	}, [startValue, endValue, handler]);

	return (
		<SliderInput
			startingValue={startValue}
			endingValue={endValue}
			setStartingValue={setStartValue}
			setEndingValue={setEndValue}
			{...props}
		/>
	);
};

export default SearchControl;
