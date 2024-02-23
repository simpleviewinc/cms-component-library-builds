import React, { forwardRef } from 'react';
import TidbitLayoutTemplate, { TidbitLayoutTemplateProps } from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import styles from '../Tidbit.module.css';

const OfferTidbit = forwardRef<HTMLElement, TidbitLayoutTemplateProps>(
	function OfferTidbit(
		{ data, heading = 2, sizeVariant, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['offer', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const metaTextTitle = data.listings && data.listings[0].title;

		const metaTextBody = (data.startDate || !!data.endDate) && (
				<OfferDateValid
					startDate={
						data.startDate
							? new Date(data.startDate)
							: undefined
					}
					endDate={
						data.endDate
							? new Date(data.endDate)
							: undefined
					}
				/>
		);

		return (
			<TidbitLayoutTemplate
				className={classes}
				data={data}
				heading={heading}
				metaTextTitle={metaTextTitle}
				metaTextBody={metaTextBody}
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			/>
		);
	},
);

export default OfferTidbit;