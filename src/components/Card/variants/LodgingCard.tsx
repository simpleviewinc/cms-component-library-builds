import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Rating from '../../Rating';
import styles from '../Card.module.css';

const LodgingCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function LodgingCard(
		{ data, photoCredit, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-lodging', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList = !!data.primary_cat || !!data.rating;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				stickerType={data.region ? 'sticker' : 'none'}
				stickerTitle={data.region?.title}
				photoCredit={photoCredit}
				{...otherProps}
				className={classes}
			>
				{hasDetailList && (
					<>
						{data.subcats?.length &&
							data.subcats.length > 0 && (
								<Text
									className={styles.subcat}
									variant='textXs'
									weight='medium'
								>
									{data.subcats[0].title}
								</Text>
							)}

						{!!data.rating && (
							<Rating
								className={styles.rating}
								rating={data.rating.rating}
								ratingLink={data.rating.link}
								tripAdvisorRatingImageUrl={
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

export default LodgingCard;
