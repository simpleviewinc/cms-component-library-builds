import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import { WrapLink } from '../../Link';
import Image from '../../Image';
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
									variant='textSm'
									weight='medium'
								>
									{data.subcats[0].title}
								</Text>
							)}

						{!!data.rating && (
							<WrapLink
								className={styles.rating}
								link={{
									url: data.rating.link,
									target: '_blank',
								}}
							>
								<Image
									id='rating-image'
									defaultSource={{
										imageUrl: data.rating.image,
									}}
									alt={`${data.rating.rating} star rating`}
								/>
							</WrapLink>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default LodgingCard;
