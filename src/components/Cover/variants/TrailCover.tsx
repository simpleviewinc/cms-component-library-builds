import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

const TrailCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function TrailCover(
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
			classes: ['cover-trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<CoverLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='difficulty'
				stickerTitle={data.difficulty}
				{...otherProps}
				className={classes}
			>
				{!!data.region && (
					<Text
						variant={
							sizeVariant === 'sm' ? 'textSm' : 'textMd'
						}
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}

				{!!data.distance && (
					<Text
						as='div'
						className={styles['icon-item']}
						variant={
							sizeVariant === 'sm' ? 'textSm' : 'textMd'
						}
						weight='medium'
					>
						<Icon
							name='person-hiking'
							iconSize={
								sizeVariant === 'sm' ? 'sm' : 'md'
							}
							widthType={
								sizeVariant === 'sm'
									? 'fixed'
									: 'inherit'
							}
						/>
						{data.distance}
					</Text>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default TrailCover;
