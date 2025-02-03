import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './RestaurantDetail.module.css';

const RestaurantDetail = forwardRef<
	HTMLDivElement,
	Omit<LEODetailLayoutProps, 'leoType'>
>(function RestaurantDetail({ className = '', ...otherProps }, ref) {
	const classes = getClasses({
		classes: [
			'leo-detail-restaurant',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='Restaurant Detail'>
			<LEODetailLayout
				ref={ref}
				className={classes}
        leoType='restaurant'
				{...otherProps}
			/>
		</ErrorBoundary>
	);
});

export default RestaurantDetail;
