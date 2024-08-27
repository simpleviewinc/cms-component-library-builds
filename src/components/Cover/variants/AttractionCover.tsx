import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';

const AttractionCard = forwardRef<
	HTMLElement,
	CoverLayoutTemplateProps
>(function AttractionCard(
	{ data, heading = 2, sizeVariant, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['cover-attraction', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	return (
		<CoverLayoutTemplate
			ref={ref}
			data={data}
			heading={heading}
			sizeVariant={sizeVariant}
			stickerType='sticker'
			stickerTitle={data.subcats && data.subcats[0].title}
			{...otherProps}
			className={classes}
		>
			{!!data.region && (
				<Text
					variant={sizeVariant === 'sm' ? 'textSm' : 'textMd'}
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}

			{!!data.rating && (
				<Rating
					rating={data.rating.rating}
					colorVariant='white'
					ratingLink={data.rating.link}
					tripadvisorRatingImageUrl={data.rating.image}
				/>
			)}
		</CoverLayoutTemplate>
	);
});

export default AttractionCard;
