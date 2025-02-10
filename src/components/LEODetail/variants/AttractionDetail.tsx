import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './AttractionDetail.module.css';

const AttractionDetail = forwardRef<
	HTMLDivElement,
	Omit<LEODetailLayoutProps, 'leoType'>
>(function AttractionDetail({ className = '', ...otherProps }, ref) {
	const classes = getClasses({
		classes: [
			'leo-detail-attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Attraction Detail'>
			<LEODetailLayout
				ref={ref}
				className={classes}
				leoType='attraction'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
});

export default AttractionDetail;
