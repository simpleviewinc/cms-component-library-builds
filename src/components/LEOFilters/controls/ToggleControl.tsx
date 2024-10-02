import React from 'react';
import InputToggle from '../../InputToggle';
import type { LEOFilter, LEOFilterToggle } from '../types';

const SearchControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterToggle,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterToggle['value'];
	const handler = onChange as LEOFilterToggle['onChange'];

	return (
		<InputToggle
			defaultChecked={!!val}
			onChange={(e) => handler?.(!!e.target.checked)}
			{...props}
		/>
	);
};

export default SearchControl;
