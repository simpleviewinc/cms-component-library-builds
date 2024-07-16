import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

const TourCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function TourCover(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-tour', ...className.trim().split(' ')],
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
						as='p'
						variant={
							sizeVariant === 'md' ? 'textXs' : 'textMd'
						}
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}
				{!!data.time_range && (
					<Text
						as='div'
						className={styles['icon-item']}
						variant={
							sizeVariant === 'md' ? 'textXs' : 'textMd'
						}
						weight='medium'
					>
						<Icon
							name='clock'
							appearance='regular'
							iconSize={
								sizeVariant === 'md' ? 'sm' : 'md'
							}
							widthType='fixed'
						/>
						{data.time_range}
					</Text>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default TourCover;
