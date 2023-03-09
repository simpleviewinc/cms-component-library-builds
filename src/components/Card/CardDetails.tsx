import React, { forwardRef, Fragment } from 'react';
import { SVComponent } from '../../types/shared';
import { DetailsType, CardTypes } from '../../types/details';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import Tag from '../Tag';
import TagList from '../TagList';
import PriceScale from '../PriceScale';
import Date from '../Date';
import DateRange from '../DateRange';
import { List, ListItem } from '../List';
import { WrapLink } from '../Link';
import { Text } from '../Text';
import Icon from '../Icon';
import OfferDateValid from '../OfferDateValid';
import Difficulty from '../Difficulty';
import useDetailsValidation from '../../hooks/useDetailsValidation';
import styles from './Card.module.css';

export type CardDetailsProps = {
	/**
	 * An object containing relevant details to display
	 */
	details: DetailsType;
	/**
	 * The type of card in which the details will be displayed
	 */
	type: CardTypes;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `Details` component renders details like categories, title, location, and more for components like `Card`.
 */
const CardDetails = forwardRef<HTMLDivElement, CardDetailsProps>(
	function CardDetails(
		{ details, type, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['details', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const heading = details.heading || 2;
		const { detailList, listContents } =
			useDetailsValidation(details);
		const title = !!detailList.title && (
			<Text
				className={styles['detail-title']}
				as={`h${heading}`}
				variant={`heading${heading}`}
			>
				<WrapLink link={details.link}>
					{detailList.title}
				</WrapLink>
			</Text>
		);
		const yelpRating = !!detailList.yelpRating && (
			<ListItem className={styles['yelp-rating']}>
				{typeof detailList.yelpRating.image === 'string' ? (
					<WrapLink
						link={{
							url: detailList.yelpRating.url,
							target: '_blank',
						}}
					>
						<Image
							defaultSource={{
								imageUrl: detailList.yelpRating.image,
							}}
							alt={detailList.yelpRating.alt || ''}
						/>
					</WrapLink>
				) : (
					<WrapLink
						link={{
							url: detailList.yelpRating.url,
							target: '_blank',
						}}
					>
						{detailList.yelpRating.image}
					</WrapLink>
				)}
			</ListItem>
		);
		const taRating = !!detailList.tripadvisorRating && (
			<ListItem className={styles['ta-rating']}>
				{typeof detailList.tripadvisorRating.image ===
				'string' ? (
					<WrapLink
						link={{
							url: detailList.tripadvisorRating.url,
							target: '_blank',
						}}
					>
						<Image
							defaultSource={{
								imageUrl:
									detailList.tripadvisorRating.image,
							}}
							alt={detailList.tripadvisorRating.alt || ''}
						/>
					</WrapLink>
				) : (
					<WrapLink
						link={{
							url: detailList.tripadvisorRating.url,
							target: '_blank',
						}}
					>
						{detailList.tripadvisorRating.image}
					</WrapLink>
				)}
			</ListItem>
		);
		const categories = !!detailList.categories &&
			!!detailList.categories.length && (
				<ListItem>
					<TagList
						tags={detailList.categories.map((cat) => ({
							title: cat.name,
						}))}
					/>
				</ListItem>
			);
		const description = !!detailList.description && (
			<Text className={styles.description}>
				{detailList.description}
			</Text>
		);

		return (
			<div
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{type === 'accommodation' && (
					<>
						{!!detailList.region && (
							<Tag
								className={styles['detail-tag']}
								title={detailList.region}
							/>
						)}

						{title}

						{!!listContents.accommodation.length && (
							<List className={styles['detail-list']}>
								{!!detailList.primaryCategory && (
									<ListItem
										className={styles['minor-text']}
									>
										{
											detailList.primaryCategory
												.name
										}
									</ListItem>
								)}

								{yelpRating}

								{taRating}
							</List>
						)}
					</>
				)}

				{type === 'restaurant' && (
					<>
						{detailList.primaryCategory && (
							<Tag
								className={styles['detail-tag']}
								title={detailList.primaryCategory.name}
							/>
						)}

						{title}

						{!!listContents.restaurant.filter((li) => li)
							.length && (
							<List className={styles['detail-list']}>
								{detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{yelpRating}

								{taRating}

								{detailList.priceLevel && (
									<ListItem>
										<PriceScale
											level={
												detailList.priceLevel
											}
										/>
									</ListItem>
								)}
							</List>
						)}
					</>
				)}

				{type === 'events' && (
					<>
						{!!detailList.nextDate && (
							<Date
								className={styles['date-box']}
								variant='mini'
								date={detailList.nextDate}
							/>
						)}

						{title}

						{!!listContents.events.length && (
							<List className={styles['detail-list']}>
								{!!detailList.location && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.location}
									</ListItem>
								)}

								{!!detailList.dateRange && (
									<ListItem
										className={styles['minor-text']}
									>
										<DateRange
											startDate={
												detailList.dateRange
													.start
											}
											endDate={
												detailList.dateRange.end
											}
										/>
									</ListItem>
								)}
							</List>
						)}
					</>
				)}

				{type === 'tour' && (
					<>
						{title}

						{!!listContents.tour.length && (
							<List className={styles['detail-list']}>
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{categories}

								{!!detailList.timeRange && (
									<ListItem
										className={`${styles['minor-text']} ${styles['icon-item']}`}
									>
										<Icon
											name='clock'
											appearance='regular'
										/>
										{detailList.timeRange}
									</ListItem>
								)}

								{yelpRating}

								{taRating}
							</List>
						)}
					</>
				)}

				{type === 'trails' && (
					<>
						{!!detailList.difficulty && (
							<Difficulty
								className={styles['detail-difficulty']}
								level={detailList.difficulty}
							/>
						)}

						{title}

						{!!listContents.trails.length && (
							<List className={styles['detail-list']}>
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{categories}

								{!!detailList.distance && (
									<ListItem
										className={`${styles['minor-text']} ${styles['icon-item']}`}
									>
										<Icon name='person-hiking' />
										{detailList.distance}
									</ListItem>
								)}
							</List>
						)}
					</>
				)}

				{type === 'attraction' && (
					<>
						{title}

						{!!listContents.attraction.length && (
							<List className={styles['detail-list']}>
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{categories}

								{yelpRating}

								{taRating}
							</List>
						)}
					</>
				)}

				{type === 'blogs' && (
					<>
						{!!detailList.primaryCategory && (
							<Text
								as='span'
								className={styles['minor-text']}
							>
								{detailList.primaryCategory.name}
							</Text>
						)}

						{title}

						{!!listContents.blogs.length && (
							<List className={styles['detail-list']}>
								{!!detailList.publishDate && (
									<ListItem
										className={styles['minor-text']}
									>
										<Date
											date={
												detailList.publishDate
											}
											format='MMM d yyyy'
										/>
									</ListItem>
								)}
							</List>
						)}

						{description}
					</>
				)}

				{type === 'offers' && (
					<>
						{title}

						{!!listContents.offers.length && (
							<List className={styles['detail-list']}>
								{!!detailList.location && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.location}
									</ListItem>
								)}

								{!!detailList.validDate && (
									<ListItem
										className={styles['minor-text']}
									>
										<OfferDateValid
											startDate={
												detailList.validDate
													.start
											}
											endDate={
												detailList.validDate.end
											}
										/>
									</ListItem>
								)}
							</List>
						)}
					</>
				)}

				{type === 'mediagallery' && (
					<>
						{title}

						{description}

						{!!detailList.credits && (
							<Text
								as='span'
								className={styles['minor-text']}
							>
								Photo Credit: {detailList.credits}
							</Text>
						)}
					</>
				)}

				{type === 'nav' && title}

				{type === 'slides' && (
					<>
						{title}

						{description}
					</>
				)}
			</div>
		);
	},
);

export default CardDetails;
