import React from 'react';
import TextareaInput from '../../TextareaInput';
import type { LEOFilter, LEOFilterTextarea } from '../types';

const TextareaControl = ({
	uiControl: _uiControl,
	title: _title,
	value,
	onChange,
	...otherProps
}: LEOFilter) => {
	const props = { ...otherProps } as Omit<
		LEOFilterTextarea,
		'uiControl' | 'title' | 'value' | 'onChange'
	>;
	const val = value as LEOFilterTextarea['value'];
	const handler = onChange as LEOFilterTextarea['onChange'];

	return (
		<TextareaInput
			defaultValue={val}
			onChange={(e) => handler?.(e.target.value)}
			{...props}
		/>
	);
};

export default TextareaControl;
