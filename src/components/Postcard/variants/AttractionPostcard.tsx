import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from './AttractionPostcard.module.css';

export type AttractionPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const AttractionPostcard = forwardRef<
	HTMLDivElement,
	AttractionPostcardProps
>(function AttractionPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			data={data}
			slideType='attraction'
			heading={heading}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{!!data?.region?.title && (
					<Text
						variant='textSm'
						className={styles.region}
					>
						{data.region.title}
					</Text>
				)}
				{!!data?.subcats?.[0]?.title && (
					<Text
						variant='textSm'
						className={styles.subcat}
					>
						{data.subcats[0].title}
					</Text>
				)}
				{data?.rating?.rating !== undefined && (
					<Rating
						className={styles.rating}
						rating={data.rating.rating}
						tripAdvisorRatingImageUrl={data.rating.image}
						ratingLink={data.rating.link}
					/>
				)}
			</div>
		</PostcardLayout>
	);
});

export default AttractionPostcard;
