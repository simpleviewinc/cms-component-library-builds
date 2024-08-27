import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import styles from '../Postcard.module.css';
import PostcardLayout from '../layout/PostcardLayout';

export type RestaurantPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const RestaurantPostcard = forwardRef<
	HTMLElement,
	RestaurantPostcardProps
>(function RestaurantPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-restaurant',
			...className.trim().split(' '),
		],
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
				slideType='restaurant'
				hasTripBuilder={data.hasTripBuilder || false}
				showPhotoCredit
			>
				{/* detials */}
			</PostcardLayout>
		</article>
	);
});

export default RestaurantPostcard;
