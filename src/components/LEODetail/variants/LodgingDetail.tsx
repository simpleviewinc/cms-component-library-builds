import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './LodgingDetail.module.css';

const LodgingDetail = forwardRef<HTMLDivElement, Omit<LEODetailLayoutProps, 'leoType'>>(
	function LodgingDetail({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: [
				'leo-detail-lodging',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Lodging Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
          leoType='lodging'
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default LodgingDetail;
