import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';

export type AccommodationPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AccommodationPostcard = forwardRef<
	HTMLElement,
	AccommodationPostcardProps
>(function AccommodationPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['postcard-lodging', ...className.trim().split(' ')],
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
				slideType='lodging'
				hasTripBuilder={data.hasTripBuilder || false}
				showPhotoCredit
			>
				{/* detials */}
			</PostcardLayout>
		</article>
	);
});

export default AccommodationPostcard;
