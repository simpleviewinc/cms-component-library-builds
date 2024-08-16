import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import PostcardLayout from '../layout/PostcardLayout';
import { GenerateSourcesProps } from '../../../hooks';
import styles from '../Postcard.module.css';

export type EventPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const EventPostcard = forwardRef<HTMLElement, EventPostcardProps>(
	function EventPostcard(
		{
			data,
			heading = 2,
			assetFormat,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<PostcardLayout
					data={data}
					heading={heading}
					slideType='event'
					hasTripBuilder={data.hasTripBuilder || false}
					showPhotoCredit
					assetFormat={assetFormat}
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default EventPostcard;
