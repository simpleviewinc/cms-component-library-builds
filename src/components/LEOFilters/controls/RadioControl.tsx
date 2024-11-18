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
	const valuesArg = value as LEOFilterRadio['value'];
	const handler = onChange as LEOFilterRadio['onChange'];

	const [values, setValues] = React.useState(valuesArg);

	return (
		<RadioGroup
			{...props}
			onChange={(e) => {
				const { value: selectedValue } =
					e.target as HTMLInputElement;
				const newVals = [...(values || [])].map((val) => ({
					...val,
					value: val.name === selectedValue || false,
				}));
				setValues(newVals);
				handler?.(newVals);
			}}
		>
			{values?.map((item) => (
				<RadioButton
					label={item.label}
					id={item.name}
					value={item.name}
					key={item.name}
					hint={item.hint}
					checked={item.value}
				/>
			))}
		</RadioGroup>
	);
};

export default SearchControl;
