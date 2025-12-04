import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

const TourCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function TourCover(
		{ data, heading = 2, className = '', ...otherProps },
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
				stickerType='sticker'
				stickerTitle={data.subcats && data.subcats[0].title}
				{...otherProps}
				className={classes}
			>
				{!!data.region && (
					<Text
						as='p'
						variant='textXs'
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}
				{!!data.time_range && (
					<Text
						as='div'
						className={styles['icon-item']}
						variant='textXs'
						weight='medium'
					>
						<Icon
							def={faClock}
							iconSize='sm'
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
