import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Rating from '../../Rating';
import styles from '../Card.module.css';

const AttractionCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function AttractionCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'card-attraction',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.subcats?.length || !!data.rating;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.region ? 'sticker' : 'none'}
				stickerTitle={
					data.subcats?.length
						? data.subcats[0].title
						: undefined
				}
				{...otherProps}
				className={classes}
			>
				{hasDetailList && (
					<>
						{!!data.region && (
							<Text
								className={styles.region}
								variant='textXs'
								weight='medium'
							>
								{data.region.title}
							</Text>
						)}
						{!!data.rating && (
							<Rating
								className={styles.rating}
								rating={data.rating.rating}
								ratingLink={data.rating.link}
								tripadvisorRatingImageUrl={
									data.rating.image
								}
							/>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default AttractionCard;
