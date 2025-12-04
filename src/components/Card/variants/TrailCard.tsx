import React, { forwardRef } from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Card.module.css';

const TrailCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function TrailCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.tags?.length || !!data.distance;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.difficulty ? 'difficulty' : 'none'}
				stickerTitle={
					data.difficulty ? data.difficulty : undefined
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
						{!!data.distance && (
							<Text
								className={styles.distance}
								variant='textXs'
								weight='medium'
								as='div'
							>
								<Icon
									def={faPersonHiking}
									iconSize='sm'
								/>
								<span className={styles['icon-item']}>
									{data.distance}
								</span>
							</Text>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default TrailCard;
