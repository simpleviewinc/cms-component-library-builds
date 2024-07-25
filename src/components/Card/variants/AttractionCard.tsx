import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import { WrapLink } from '../../Link';
import Image from '../../Image';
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
								variant='textSm'
								weight='medium'
							>
								{data.region.title}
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
									id='attraction-rating-image'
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

export default AttractionCard;
