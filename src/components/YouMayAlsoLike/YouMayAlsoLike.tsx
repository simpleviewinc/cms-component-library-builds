import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import ImageTidbit from '../ImageTidbit';
import { useCloudinaryAsset } from '../../hooks';
import { Text } from '../Text';
import styles from './YouMayAlsoLike.module.css';

export type YouMayAlsoLikeDataType = {
	id: string;
	title?: string;
	image?: {
		alt_text?: string;
		resource?: {
			raw?: {
				resource_type?: string;
				format?: string;
				pages?: number;
				public_id?: string;
			};
		};
		title?: string;
	};
	url?: string;
	description?: string;
};

export type YouMayAlsoLikeProps = {
	/**
	 * The title for the heading area.
	 */
	title?: string;
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
	/**
	 * The array of objects representing the data to display as image tidbits.
	 */
	data: {
		data: YouMayAlsoLikeDataType;
		heading?: HeadingType;
		hidePhotoCredit?: boolean;
		defaultSize?: {
			width: number;
			aspect: number;
		};
		dataType?: DataTypes.DataType['type'];
	}[];
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
	/**
	 * The max number of results to display.
	 */
	maxResults?: number;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A component that shows up to the `maxResults` number of related content. The `YouMayAlsoLikeDataType` matched the base implementation data structure.
 */
const YouMayAlsoLike = forwardRef<HTMLDivElement, YouMayAlsoLikeProps>(
	function YouMayAlsoLike(
		{
			data,
			title,
			heading = 3,
			listingsCategoryMap,
			maxResults,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'you-may-also-like',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const { generateSources } = useCloudinaryAsset();
		let max = maxResults;
		
		if (data.length < 1) {
			if (
				typeof process !== 'undefined' &&
				process?.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`There should be at least one data object in order to render.`,
				);
			}
			return <div />;
		}
		
		if (max !== undefined && max < 1) {
			if (
				typeof process !== 'undefined' &&
				process?.env?.NODE_ENV !== 'production'
			) {
				// eslint-disable-next-line no-console
				console.warn(
					`maxResults can not be less than 1. maxResults has been set to 1.`,
				);
			}
			max = 1;
		}

		const slicedData = data.slice(0, max);
		const formattededData = slicedData.map(item => {
			const { defaultSource } = generateSources({
				asset: item.data.image?.resource?.raw?.public_id || '',
				defaultSize: item.defaultSize
					? item.defaultSize
					: { width: 440, aspect: 1 / 1 },
			});
			const newObj = {
				data: {
					_id: item.data.id,
					asset: {
						_id: item.data.id,
						type:
							(item.data.image?.resource?.raw
								?.format as DataTypes.DataType['asset']['type']) ||
							'image',
						thumbnail: defaultSource.imageUrl,
						altText:
							item.data.image?.alt_text ||
							item.data.image?.title,
					},
					type: item.dataType || 'slide',
					title: item.data.title || '',
					description: item.data.description,
					teaser: item.data.description,
					link: item.data.url
						? { url: item.data.url }
						: undefined,
				},
				heading: item.heading,
				hidePhotoCredit: item.hidePhotoCredit,
			};
			return newObj;
		});

		return (
			<ErrorBoundary name='You May Also Like'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<Text
						className={styles.title}
						as={`h${heading}`}
					>
						{title}
					</Text>
					<div className={styles['content-wrapper']}>
						{formattededData?.map((tidbit) => (
							<div
								key={tidbit.data._id}
								className={styles['ymal-tidbit']}
							>
								<ImageTidbit
									data={tidbit.data}
									heading={tidbit.heading}
									hidePhotoCredit={
										tidbit.hidePhotoCredit
									}
									listingsCategoryMap={
										listingsCategoryMap
									}
								/>
							</div>
						))}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default YouMayAlsoLike;
