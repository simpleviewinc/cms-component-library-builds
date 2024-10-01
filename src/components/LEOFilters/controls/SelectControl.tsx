import React from 'react';
import DropdownInput from '../../DropdownInput';
import type { LEOFilterSelect } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';

const SearchControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilterSelect) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<DropdownInput
				defaultValue={value}
				onChange={(e) => onChange(e.target.value)}
				{...(props as Omit<
					LEOFilterSelect,
					'uiControl' | 'title' | 'value' | 'onChange'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
