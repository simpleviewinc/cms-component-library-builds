import React from 'react';
import InputToggle from '../../InputToggle';
import type { LEOFilterToggle } from '../types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../../lib/componentLib';

const SearchControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilterToggle) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	return (
		<div className={classes}>
			<div className={styles['filter-label']}>{title}</div>
			<InputToggle
				defaultChecked={!!value}
				onChange={(e) => onChange(!!e.target.checked)}
				{...(props as Omit<
					LEOFilterToggle,
					'uiControl' | 'title' | 'value' | 'onChange'
				>)}
			/>
		</div>
	);
};

export default SearchControl;
