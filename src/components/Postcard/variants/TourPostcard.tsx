import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import Icon from '../../Icon';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import styles from './TourPostcard.module.css';

export type TourPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const TourPostcard = forwardRef<HTMLDivElement, TourPostcardProps>(
	function TourPostcard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-tour', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<PostcardLayout
				ref={ref}
				className={classes}
				data={data}
				slideType='tour'
				heading={heading}
				{...otherProps}
			>
				<div className={styles['text-content']}>
					{!!data?.subcats?.[0]?.title && (
						<Text
							variant='textSm'
							weight='medium'
							className={styles.subcat}
						>
							{data.subcats[0].title}
						</Text>
					)}
					{!!data?.region?.title && (
						<Text
							variant='textSm'
							weight='medium'
							className={styles.region}
						>
							{data.region.title}
						</Text>
					)}
					{!!data.time_range && (
						<Text
							className={styles['time-range']}
							variant='textSm'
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
				</div>
			</PostcardLayout>
		);
	},
);

export default TourPostcard;
