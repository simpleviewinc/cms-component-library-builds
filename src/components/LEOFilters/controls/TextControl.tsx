import React from 'react';
import TextInput from '../../TextInput';
import type { LEOFilter, LEOFilterText } from '../types';

const SearchControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterText,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterText['value'];
	const handler = onChange as LEOFilterText['onChange'];

	return (
		<TextInput
			defaultValue={val}
			onChange={(e) => handler?.(e.target.value)}
			{...props}
		/>
	);
};

export default SearchControl;
