import React from 'react';
import type { LEOFilter, LEOFilterCheckbox } from '../types';
import Checkbox from '../../Checkbox';

const CheckboxControl = ({
	uiControl: _uiControl,
	title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterCheckbox,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const values = value as LEOFilterCheckbox['value'];
	const handler = onChange as LEOFilterCheckbox['onChange'];

	return (
		<fieldset>
			<legend className='sr-only'>{title}</legend>
			{values?.map((item) => (
				<Checkbox
					label={item.label}
					name={item.name}
					key={item.name + String(item.value || false)}
					hint={item?.hint}
					checked={!!item.value}
					onChange={(e) => {
						const newValues = [...values];
						newValues[values.indexOf(item)] = {
							...item,
							value: e.target.checked,
						};
						handler?.(newValues);
					}}
					{...props}
				/>
			))}
		</fieldset>
	);
};

export default CheckboxControl;
