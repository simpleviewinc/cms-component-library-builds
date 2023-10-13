import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import TagList from '../../TagList';
import Image from '../../Image';
import styles from '../Cover.module.css';

export type AttractionCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const AttractionCard = forwardRef<HTMLElement, AttractionCardProps>(
	function AttractionCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'cover-attraction',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.subcats?.length || !!data.rating;

		return (
			<article
				className={classes}
				ref={ref}
				aria-labelledby={`${data._id}_title`}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['cover-inner']}>
					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						hasTripBuilder={data.hasTripBuilder}
						link={data.link}
					/>

					<div className={styles.details}>
						<Text
							className={styles['cover-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='slideTitle'
						>
							{data.title}
						</Text>

						{hasDetailList && (
							<>
								{!!data.region && (
									<Text variant='slideMeta'>
										{data.region.title}
									</Text>
								)}

								{!!data.subcats?.length && (
									<TagList
										tags={data.subcats.map(
											(cat) => ({
												title: cat.title,
											}),
										)}
									/>
								)}

								{!!data.rating && (
									<WrapLink
										className={styles.rating}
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
								)}
							</>
						)}
					</div>
				</div>
			</article>
		);
	},
);

export default AttractionCard;
