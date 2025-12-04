import React, { forwardRef } from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import Icon from '../../Icon';
import DifficultySticker, {
	DifficultyLevel,
} from '../../DifficultySticker';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import styles from './TrailPostcard.module.css';

export type TourPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const TourPostcard = forwardRef<HTMLDivElement, TourPostcardProps>(
	function TourPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const difficultySticker = !!data.difficulty &&
			data.difficulty in DifficultyLevel && (
				<DifficultySticker
					className={styles.difficulty}
					level={data.difficulty}
				/>
			);

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				subtitle={difficultySticker}
				slideType='trail'
				heading={heading}
				{...otherProps}
			>
				<div className={styles['text-content']}>
					{!!data?.region?.title && (
						<Text
							variant='textSm'
							className={styles.region}
						>
							{data.region.title}
						</Text>
					)}
					{!!data.distance && (
						<Text
							className={styles.distance}
							variant='textSm'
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
				</div>
			</PostcardLayout>
		);
	},
);

export default TourPostcard;
