import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './EventDetail.module.css';

const EventDetail = forwardRef<HTMLDivElement, Omit<LEODetailLayoutProps, 'leoType'>>(
	function EventDetail({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: [
				'leo-detail-event',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Event Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
          leoType='event'
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default EventDetail;
