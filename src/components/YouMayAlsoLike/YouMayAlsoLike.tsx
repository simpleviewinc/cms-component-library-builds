import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ImageTidbit, { ImageTidbitProps } from '../ImageTidbit';
import { Text } from '../Text';
import styles from './YouMayAlsoLike.module.css';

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
	 * The array of objects representing the data to display as Image Tidbits.
	 */
	slides: {
		heading?: HeadingType;
		hidePhotoCredit?: boolean;
		defaultSize?: {
			width: number;
			aspect: number;
		};
	} & ImageTidbitProps[];
	/**
	 * The max number of results to display.
	 */
	maxResults?: number | undefined;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponentWithRef;

/**
 * A component that shows up to the `maxResults` number of related content in the ImageTidbit format.
 *
 * - `--ymal-display-override`: Adjusts the diplay of the whole component.
 * - `--ymal-flex-direction-override`: Adjusts the flex-direction of the whole component.
 * - `--ymal-gap-override`: Adjusts the gap of the whole component.
 *
 *
 * - `--ymal-content-display-override`: Adjusts the diplay of the content / tidbit portion of the component.
 * - `--ymal-content-flex-direction-override`: Adjusts the flex direction of the content / tidbit portion of the component.
 * - `--ymal-content-grid-template-override`: Adjusts the grid template of the content / tidbit portion of the component.
 * - `--ymal-content-gap-override`: Adjusts the diplay of the content / tidbit portion of the component.
 *
 *
 * - `--ymal-title-font-size-override`: Adjusts the font size of the heading title.
 * - `--ymal-title-line-height-override`: Adjusts the line height of the heading title.
 * - `--ymal-title-letter-spacing-override`: Adjusts the letter spacing of the heading title.
 * - `--ymal-title-font-weight-override`: Adjusts the font weight of the heading title.
 */
const YouMayAlsoLike = ({
	slides,
	title,
	heading = 3,
	maxResults,
	fullwidth,
	className = '',
	ref,
	...otherProps
}: YouMayAlsoLikeProps) => {
	const classes = getClasses({
		classes: [
			'you-may-also-like',
			fullwidth ? 'full-width' : 'contained-width',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	let max = maxResults;

	if (!slides || !Array.isArray(slides) || slides.length < 1) {
		if (
			typeof process !== 'undefined' &&
			process?.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`There should be at least one data object in an array in order to render.`,
			);
		}
		return <div />;
	}

	if (typeof maxResults !== 'number' || Number.isNaN(maxResults)) {
		if (
			typeof process !== 'undefined' &&
			process?.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.warn(
				`maxResults must be a number, if provided. maxResults has been cleared.`,
			);
		}
		max = undefined;
	}

	if (maxResults !== undefined && maxResults < 1) {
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

	const slicedData = slides.slice(0, max);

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
					{slicedData?.map((tidbit) => (
						<div
							key={tidbit.id}
							className={styles['ymal-tidbit']}
						>
							<ImageTidbit
								{...tidbit}
								heading={tidbit.heading}
								hidePhotoCredit={tidbit.hidePhotoCredit}
							/>
						</div>
					))}
				</div>
			</div>
		</ErrorBoundary>
	);
};
export default YouMayAlsoLike;
