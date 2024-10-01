import React, { useState } from 'react';
import type { LEOFilterSlider } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';
import SliderInput from '../../SliderInput';

const SearchControl = ({
	uiControl,
	title,
	value,
	// TODO: onChange,
	...props
}: LEOFilterSlider) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	const defaultValue = value as LEOFilterSlider['value'];
	const [startValue, setStartValue] = useState(
		defaultValue?.startingValue || 0,
	);
	const [endValue, setEndValue] = useState(
		defaultValue?.endingValue || 100,
	);

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<SliderInput
				startingValue={startValue}
				endingValue={endValue}
				setStartingValue={setStartValue}
				setEndingValue={setEndValue}
				{...(props as Omit<
					LEOFilterSlider,
					'value' | 'onChange' | 'uiControl' | 'title'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
