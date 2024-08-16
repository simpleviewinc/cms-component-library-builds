import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';
import { GenerateSourcesProps } from '../../../hooks';

export type TrailPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	assetFormat: Omit<GenerateSourcesProps, 'asset'>;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailPostcard = forwardRef<HTMLElement, TrailPostcardProps>(
	function TrailPostcard(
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
			classes: ['postcard-trail', ...className.trim().split(' ')],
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
					slideType='trail'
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

export default TrailPostcard;
