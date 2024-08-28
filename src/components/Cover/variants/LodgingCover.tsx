import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';

const LodgingCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function LodgingCover(
		{
			data,
			heading = 2,
			sizeVariant = 'md',
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'cover-accommodation',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='sticker'
				stickerTitle={data.region && data.region.title}
				{...otherProps}
				className={classes}
			>
				{data.subcats && data.subcats[0] && (
					<Text
						variant={
							sizeVariant === 'sm' ? 'textSm' : 'textMd'
						}
						weight='medium'
					>
						{data.subcats[0].title}
					</Text>
				)}

				{!!data.rating && (
					<Rating
						rating={data.rating.rating}
						colorVariant='white'
						tripAdvisorRatingImageUrl={data.rating.image}
						ratingLink={data.rating.link}
					/>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default LodgingCover;
