import React from 'react';
import TextareaInput from '../../TextareaInput';
import type { LEOFilterTextarea } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';

const SearchControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilterTextarea) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<TextareaInput
				defaultValue={value}
				onChange={(e) => onChange(e.target.value)}
				{...(props as Omit<
					LEOFilterTextarea,
					'uiControl' | 'title' | 'value' | 'onChange'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
