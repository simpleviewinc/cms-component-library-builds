import React from 'react';
import SearchInput from '../../SearchInput';
import type { LEOFilter, LEOFilterSearch } from '../types';

const SearchControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterSearch,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterSearch['value'];
	const handler = onChange as LEOFilterSearch['onChange'];

	return (
		<SearchInput
			defaultValue={val}
			onChange={(e) => handler?.(e.target.value)}
			{...props}
		/>
	);
};

export default SearchControl;
