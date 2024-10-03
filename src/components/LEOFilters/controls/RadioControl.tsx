import React from 'react';
import type { LEOFilter, LEOFilterRadio } from '../types';
import RadioGroup from '../../RadioGroup';
import RadioButton from '../../RadioButton';

const SearchControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterRadio,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const values = value as LEOFilterRadio['value'];
	const handler = onChange as LEOFilterRadio['onChange'];

	return (
		<RadioGroup {...props}>
			{values?.map((item) => (
				<RadioButton
					label={item.label}
					name={item.name}
					key={item.name}
					defaultChecked={item.name === value}
					onChange={(e) => {
						const newValues = [...values];
						if (e.target.checked) {
							newValues.forEach((v) => {
								// eslint-disable-next-line no-param-reassign
								v.value = false;
							});
							newValues[values.indexOf(item)] = {
								...item,
								value: e.target.checked,
							};
						}
						handler?.(newValues);
					}}
				/>
			))}
		</RadioGroup>
	);
};

export default SearchControl;
