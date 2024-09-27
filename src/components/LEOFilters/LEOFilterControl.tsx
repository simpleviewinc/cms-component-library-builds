/* eslint-disable no-case-declarations */

import React, { lazy, Suspense } from 'react';
import { LEOFilter } from './types';

const LEOFilterControl = ({
	type,
	label,
	name,
	value,
	onChange,
}: LEOFilter) => {
	switch (type) {
		case 'search':
			const SearchInput = lazy(() => import('../SearchInput'));
			return (
				<Suspense fallback={<div />}>
					<SearchInput
						label={label}
						name={name}
						value={
							value as
								| string
								| number
								| readonly string[]
								| undefined
						}
						onChange={onChange}
					/>
				</Suspense>
			);
		// case 'text':
		// case 'textarea':
		// case 'checkbox':
		// case 'radio':
		// case 'toggle':
		// case 'select':
		// case 'slider':
		// case 'daterange':
		// case 'number':
		// case 'location':
		default:
			return null;
	}
};

export default LEOFilterControl;
