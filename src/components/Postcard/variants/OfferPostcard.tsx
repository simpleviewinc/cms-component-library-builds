import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import PostcardLayout from '../layout/PostcardLayout';
import styles from '../Postcard.module.css';

export type OfferPostcardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const OfferPostcard = forwardRef<HTMLElement, OfferPostcardProps>(
	function OfferPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-offer', ...className.trim().split(' ')],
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
					slideType='offer'
					hasTripBuilder={data.hasTripBuilder || false}
					showPhotoCredit
				>
					{/* detials */}
				</PostcardLayout>
			</article>
		);
	},
);

export default OfferPostcard;
