import React from 'react';
import TextInput from '../../TextInput';
import type { LEOFilterText } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';

const SearchControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilterText) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<TextInput
				defaultValue={value}
				onChange={(e) => onChange(e.target.value)}
				{...(props as Omit<
					LEOFilterText,
					'uiControl' | 'title' | 'value' | 'onChange'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
