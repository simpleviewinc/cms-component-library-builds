import React, { forwardRef } from 'react';
import { DataType } from '../../../types/data-types';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import { List, ListItem } from '../../List';
import Image from '../../Image';
import styles from '../Cover.module.css';

export type AccommodationCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AccommodationCard = forwardRef<
	HTMLElement,
	AccommodationCardProps
>(function AccommodationCard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['cover', 'slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!data.primary_cat || !!data.rating;

	return (
		<article
			className={classes}
			ref={ref}
			{...otherProps}
		>
			<div className={styles['cover-inner']}>
				<div className={styles.details}>
					<Text
						className={styles['cover-title']}
						as={`h${heading}`}
						variant={`heading${heading}`}
					>
						<WrapLink link={data.link}>
							{data.title}
						</WrapLink>
					</Text>

					{hasDetailList && (
						<List className={styles['cover-list']}>
							{data.subcats && data.subcats[0] && (
								<ListItem
									className={styles['minor-text']}
								>
									{data.subcats[0].title}
								</ListItem>
							)}

							{!!data.rating && (
								<ListItem className={styles.rating}>
									<WrapLink
										link={{
											url: data.rating.link,
											target: '_blank',
										}}
									>
										<Image
											defaultSource={{
												imageUrl:
													data.rating.image,
											}}
											alt={`${data.rating.rating} star rating`}
										/>
									</WrapLink>
								</ListItem>
							)}
						</List>
					)}
				</div>

				<SlideMedia
					asset={{
						defaultSource: {
							imageUrl: data.asset.thumbnail,
						},
					}}
					type={data.asset.type}
					link={data.link}
					hasTripBuilder={data.hasTripBuilder}
				/>
			</div>
		</article>
	);
});

export default AccommodationCard;
