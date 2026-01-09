import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Icon from '../../Icon';
import styles from '../Card.module.css';

const TourCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function TourCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card-tour', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList = !!data.region || !!data.time_range;

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.subcats?.length ? 'sticker' : 'none'}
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
								variant='textXs'
								weight='medium'
							>
								{data.region.title}
							</Text>
						)}
						{!!data.time_range && (
							<Text
								className={styles['time-range']}
								variant='textXs'
								weight='medium'
								as='div'
							>
								<Icon
									def={faClock}
									iconSize='sm'
								/>
								<span>{data.time_range}</span>
							</Text>
						)}
					</>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default TourCard;
