import React, { useState } from 'react';
import type { LEOFilter, LEOFilterPriceScale } from '../types';
import PriceScale, { PriceRatingType } from '../../PriceScale';
import Checkbox from '../../Checkbox';
import styles from './PriceScaleControl.module.css';

const PriceScaleControl = ({
	uiControl: _uiControl,
	title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterPriceScale,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const valueArg = value as LEOFilterPriceScale['value'];
	const handler = onChange as LEOFilterPriceScale['onChange'];

	const [values, setValues] = useState(valueArg);

	function handleChange(level: PriceRatingType) {
		let newValues: PriceRatingType[] = [
			...(values as PriceRatingType[]),
		];
		if (!values?.includes(level as PriceRatingType)) {
			newValues = [...newValues, level as PriceRatingType];
		} else {
			newValues = newValues.filter(
				(val) => val !== (level as PriceRatingType),
			);
		}
		handler?.(newValues);
		setValues(newValues);
	}

	return (
		<fieldset>
			<legend className='sr-only'>{title}</legend>
			{[5, 4, 3, 2, 1]?.map((level) => (
				<Checkbox
					label={`Price: ${level} out of 5`}
					name={`price-scale-${level}`}
					key={level}
					checked={
						!!values?.includes(level as PriceRatingType)
					}
					onChange={() =>
						handleChange(level as PriceRatingType)
					}
					{...props}
				>
					<PriceScale
						className={styles['click-target']}
						onClick={() =>
							handleChange(level as PriceRatingType)
						}
						level={level as PriceRatingType}
					/>
				</Checkbox>
			))}
		</fieldset>
	);
};

export default PriceScaleControl;
