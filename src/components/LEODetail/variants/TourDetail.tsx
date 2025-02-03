import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './TourDetail.module.css';

const TourDetail = forwardRef<HTMLDivElement, Omit<LEODetailLayoutProps, 'leoType'>>(
	function TourDetail({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: [
				'leo-detail-tour',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Tour Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
          leoType='tour'
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default TourDetail;
