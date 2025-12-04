import React, { forwardRef } from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

const TrailCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function TrailCover(
		{ data, heading = 2, className = '', ...otherProps },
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
				stickerType='difficulty'
				stickerTitle={data.difficulty}
				{...otherProps}
				className={classes}
			>
				{!!data.region && (
					<Text
						variant='textXs'
						weight='medium'
					>
						{data.region.title}
					</Text>
				)}

				{!!data.distance && (
					<Text
						as='div'
						className={styles['icon-item']}
						variant='textXs'
						weight='medium'
					>
						<Icon
							def={faPersonHiking}
							iconSize='sm'
							widthType='fixed'
						/>
						{data.distance}
					</Text>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default TrailCover;
