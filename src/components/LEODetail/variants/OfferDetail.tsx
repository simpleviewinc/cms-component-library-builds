import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';
import LEODetailLayout from '../layout/LEODetailLayout/LEODetailLayout';
import styles from './OfferDetail.module.css';

const OfferDetail = forwardRef<HTMLDivElement, Omit<LEODetailLayoutProps, 'leoType'>>(
	function OfferDetail({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: [
				'leo-detail-offer',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Offer Detail'>
				<LEODetailLayout
					ref={ref}
					className={classes}
          leoType='offer'
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default OfferDetail;
