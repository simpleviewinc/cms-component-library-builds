import React from 'react';
import DropdownInput from '../../DropdownInput';
import type { LEOFilter, LEOFilterSelect } from '../types';

const SelectControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterSelect,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterSelect['value'];
	const handler = onChange as LEOFilterSelect['onChange'];

	return (
		<DropdownInput
			defaultValue={val}
			onChange={(e) => handler?.(e.target.value)}
			{...props}
		/>
	);
};

export default SelectControl;
