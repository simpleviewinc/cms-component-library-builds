/* eslint-disable no-case-declarations */

import React, { lazy, Suspense } from 'react';
import {
	LEOFilter,
	LEOFilterSearch,
	LEOFilterSelect,
	LEOFilterText,
	LEOFilterTextarea,
	LEOFilterToggle,
} from './types';
import styles from './LEOFilterControl.module.css';
import { getClasses } from '../../lib/componentLib';

const LEOFilterControl = ({
	uiControl,
	title,
	value,
	onChange,
	...props
}: LEOFilter) => {
	const classes = getClasses({
		classes: ['leo-filter-control', uiControl],
		cssModules: [styles],
	});

	switch (uiControl) {
		case 'search':
			const SearchInput = lazy(() => import('../SearchInput'));
			return (
				<div className={classes}>
					<Suspense fallback={<div />}>
						<div className={styles['filter-label']}>
							{title}
						</div>
						<SearchInput
							defaultValue={value}
							onChange={(e) => onChange(e.target.value)}
							{...(props as Omit<
								LEOFilterSearch,
								| 'uiControl'
								| 'title'
								| 'value'
								| 'onChange'
							>)}
						/>
					</Suspense>
				</div>
			);

		case 'text':
			const TextInput = lazy(() => import('../TextInput'));
			return (
				<div className={classes}>
					<Suspense fallback={<div />}>
						<div className={styles['filter-label']}>
							{title}
						</div>
						<TextInput
							defaultValue={value}
							onChange={(e) => onChange(e.target.value)}
							{...(props as Omit<
								LEOFilterText,
								| 'uiControl'
								| 'title'
								| 'value'
								| 'onChange'
							>)}
						/>
					</Suspense>
				</div>
			);

		case 'textarea':
			const TextareaInput = lazy(
				() => import('../TextareaInput'),
			);
			return (
				<div className={classes}>
					<Suspense fallback={<div />}>
						<div className={styles['filter-label']}>
							{title}
						</div>
						<TextareaInput
							defaultValue={value}
							onChange={(e) => onChange(e.target.value)}
							{...(props as Omit<
								LEOFilterTextarea,
								| 'uiControl'
								| 'title'
								| 'value'
								| 'onChange'
							>)}
						/>
					</Suspense>
				</div>
			);

		case 'select':
			const SelectInput = lazy(() => import('../DropdownInput'));
			return (
				<div className={classes}>
					<Suspense fallback={<div />}>
						<div className={styles['filter-label']}>
							{title}
						</div>
						<SelectInput
							defaultValue={value}
							onChange={(e) => onChange(e.target.value)}
							{...(props as Omit<
								LEOFilterSelect,
								| 'uiControl'
								| 'title'
								| 'value'
								| 'onChange'
							>)}
						/>
					</Suspense>
				</div>
			);

		case 'toggle':
			const ToggleInput = lazy(() => import('../InputToggle'));
			return (
				<div className={classes}>
					<Suspense fallback={<div />}>
						<div className={styles['filter-label']}>
							{title}
						</div>
						<ToggleInput
							defaultChecked={!!value}
							onChange={(e) =>
								onChange(!!e.target.checked)
							}
							{...(props as Omit<
								LEOFilterToggle,
								| 'uiControl'
								| 'title'
								| 'value'
								| 'onChange'
							>)}
						/>
					</Suspense>
				</div>
			);

		// case 'slider':

		// case 'number':

		// case 'checkbox':

		// case 'radio':

		// case 'daterange':

		// case 'location':

		default:
			return null;
	}
};

export default LEOFilterControl;
