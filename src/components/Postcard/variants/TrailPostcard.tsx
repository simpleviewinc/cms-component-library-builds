import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';

export type TrailPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailPostcard = forwardRef<HTMLElement, TrailPostcardProps>(
	function TrailPostcard(
		{ data, heading = 2, className = '', ...otherProps },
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
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default TrailPostcard;
