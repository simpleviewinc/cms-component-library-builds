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
import styles from './Details.module.css';

export type DetailsProps = {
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
const Details = forwardRef<HTMLDivElement, DetailsProps>(
	function Details(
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
				{/* accommodation details */}
				{type === 'accommodation' && (
					<>
						{/* region */}
						{!!detailList.region && (
							<Tag
								className='detail-tag'
								title={detailList.region}
							/>
						)}

						{/* title */}
						{title}

						{!!listContents.accommodation.length && (
							<List className={styles['detail-list']}>
								{/* primary category */}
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

								{/* yelp rating */}
								{yelpRating}

								{/* tripadvisor rating */}
								{taRating}
							</List>
						)}
					</>
				)}

				{/* restaurant details */}
				{type === 'restaurant' && (
					<>
						{/* primary category */}
						{detailList.primaryCategory && (
							<Tag
								className='detail-tag'
								title={detailList.primaryCategory.name}
							/>
						)}

						{/* title */}
						{title}

						{!!listContents.restaurant.filter((li) => li)
							.length && (
							<List className={styles['detail-list']}>
								{/* region */}
								{detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{/* yelp rating */}
								{yelpRating}

								{/* tripadvisor rating */}
								{taRating}

								{/* price scale */}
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

				{/* event details */}
				{type === 'events' && (
					<>
						{/* event date */}
						{!!detailList.nextDate && (
							<Date
								className={styles['date-box']}
								variant='mini'
								date={detailList.nextDate}
							/>
						)}

						{/* title */}
						{title}

						{!!listContents.events.length && (
							<List className={styles['detail-list']}>
								{/* location */}
								{!!detailList.location && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.location}
									</ListItem>
								)}

								{/* date range */}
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

				{/* tour details */}
				{type === 'tour' && (
					<>
						{/* title */}
						{title}

						{!!listContents.tour.length && (
							<List className={styles['detail-list']}>
								{/* region */}
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{/* categories */}
								{categories}

								{/* time range */}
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

								{/* yelp rating */}
								{yelpRating}

								{/* tripadvisor rating */}
								{taRating}
							</List>
						)}
					</>
				)}

				{/* trail details */}
				{type === 'trails' && (
					<>
						{/* difficulty */}
						{!!detailList.difficulty && (
							<Difficulty
								className={styles['detail-difficulty']}
								level={detailList.difficulty}
							/>
						)}

						{/* title */}
						{title}

						{!!listContents.trails.length && (
							<List className={styles['detail-list']}>
								{/* region */}
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{/* categories */}
								{categories}

								{/* distance */}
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

				{/* attraction details */}
				{type === 'attraction' && (
					<>
						{/* title */}
						{title}

						{!!listContents.attraction.length && (
							<List className={styles['detail-list']}>
								{/* region */}
								{!!detailList.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.region}
									</ListItem>
								)}

								{/* categories */}
								{categories}

								{/* yelp rating */}
								{yelpRating}

								{/* tripadvisor rating */}
								{taRating}
							</List>
						)}
					</>
				)}

				{/* blog details */}
				{type === 'blogs' && (
					<>
						{/* primary category */}
						{!!detailList.primaryCategory && (
							<Text
								as='span'
								className={styles['minor-text']}
							>
								{detailList.primaryCategory.name}
							</Text>
						)}

						{/* title */}
						{title}

						{!!listContents.blogs.length && (
							<List className={styles['detail-list']}>
								{/* publish date */}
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

						{/* description */}
						{description}
					</>
				)}

				{/* offer details */}
				{type === 'offers' && (
					<>
						{/* title */}
						{title}

						{!!listContents.offers.length && (
							<List className={styles['detail-list']}>
								{/* location */}
								{!!detailList.location && (
									<ListItem
										className={styles['minor-text']}
									>
										{detailList.location}
									</ListItem>
								)}

								{/* valid date */}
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

				{/* media gallery details */}
				{type === 'mediagallery' && (
					<>
						{/* title */}
						{title}

						{/* description */}
						{description}

						{/* image credits */}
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

				{/* nav item details */}
				{type === 'nav' &&
					// title
					title}

				{/* slide details */}
				{type === 'slides' && (
					<>
						{/* title */}
						{title}

						{/* description */}
						{description}
					</>
				)}
			</div>
		);
	},
);

export default Details;
