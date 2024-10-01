import React from 'react';
import SearchInput from '../../SearchInput';
import type { LEOFilterSearch } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';

const SearchControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilterSearch) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<SearchInput
				defaultValue={value}
				onChange={(e) => onChange(e.target.value)}
				{...(props as Omit<
					LEOFilterSearch,
					'uiControl' | 'title' | 'value' | 'onChange'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
