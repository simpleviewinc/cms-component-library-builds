import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PostcardLayout, { PostcardLayoutProps } from '../layout/PostcardLayout';
import styles from './LodgingPostcard.module.css';

export type LodgingPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const LodgingPostcard = forwardRef<
	HTMLDivElement,
	LodgingPostcardProps
>(function LodgingPostcard(
	{ data, heading, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-lodging',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			data={data}
			slideType='lodging'
			heading={heading}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{data?.region?.title && (
					<Text
						variant='textSm'
						className={styles.region}
					>
						{data.region.title}
					</Text>
				)}
				{data?.subcats?.[0]?.title && (
					<Text
						variant='textSm'
						className={data.subcat}
					>
						{data.subcats[0].title}
					</Text>
				)}
				{data?.rating?.rating !== undefined && (
					<Rating
						className={data.dating}
						rating={data.rating.rating}
						tripAdvisorRatingImageUrl={data.rating.image}
						ratingLink={data.rating.link}
					/>
				)}
			</div>
		</PostcardLayout>
	);
});

export default LodgingPostcard;
