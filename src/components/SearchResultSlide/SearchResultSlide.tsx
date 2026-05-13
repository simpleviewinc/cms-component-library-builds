import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import {
	DangerousHtml,
	HeadingType,
	SVComponentWithRef,
	ImageType,
} from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import SlideMedia from '../SlideMedia';
import { injectDangerousHtml } from '../../utils/utils';
import styles from './SearchResultSlide.module.css';

export type SearchResultSlideProps = {
	/**
	 * Image to be displayed
	 */
	image?: ImageType;
	/**
	 * Page title
	 */
	title: DangerousHtml;
	/**
	 * Page description
	 */
	description?: DangerousHtml;
	/**
	 * Page type (Listings/Events/Blog/etc.)
	 */
	pageType?: string;
	/**
	 * Link to page. If "display" is not provided,
	 * the path of the url will be displayed.
	 */
	link: LinkAsset & {
		display?: DangerousHtml;
	};
	/**
	 * Heading tag level for title
	 */
	heading?: HeadingType;
	/**
	 * Allows the conent of the slide to be selected by the user
	 */
	allowUserSelectText?: boolean;
	/**
	 * Toggle default gutters
	 */
	fullwidth?: boolean;
} & Omit<SVComponentWithRef, 'title'>;

/**
 * Search Result Slide displays a clickable search result
 *
 * CSS Variables:
 * - `--search-result-slide-padding-inline`: Override inline padding (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-max-width`: Override max width (disabled when `fullwidth` is `true`)
 * - `--search-result-slide-img-border-radius`: Override the image border radius
 */
const SearchResultSlide = ({
	image,
	heading = 2,
	title,
	description,
	pageType,
	link,
	allowUserSelectText = true,
	fullwidth = false,
	className = '',
	ref,
	...otherProps
}: SearchResultSlideProps) => {
	const classes = getClasses({
		classes: [
			'search-result-slide',
			fullwidth ? 'fullwidth' : 'contained-width',
			allowUserSelectText ? 'allow-user-select-text' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const consoleEnabled =
		typeof process !== 'undefined' &&
		process?.env?.NODE_ENV !== 'production';

	if (!title || !link) {
		if (consoleEnabled) {
			/* eslint-disable no-console */
			if (!title) {
				console.warn(
					'SearchResultSlide: Missing title, will not render',
				);
			}
			if (!link) {
				console.warn(
					'SearchResultSlide: Missing link, will not render',
				);
			}
			/* eslint-enable no-console */
		}
		return null;
	}

	let pathname: DangerousHtml;

	try {
		if (link.display) {
			pathname = link.display;
		} else {
			let baseUrl = 'https://simpleviewinc.com';
			if (typeof window !== 'undefined') {
				baseUrl = `${window.location.protocol}//${
					window.location.hostname
				}${
					window.location.port
						? `:${window.location.port}`
						: ''
				}`;
			}
			const url = new URL(link.url, baseUrl);
			pathname = url.pathname;
		}
	} catch (e) {
		if (consoleEnabled) {
			// eslint-disable-next-line no-console
			console.error(
				'SearchResultSlide: Invalid URL provided, will not render',
				e,
			);
		}
		return null;
	}

	return (
		<ErrorBoundary name='SearchResultSlide'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{!!image && (
					<div
						className={`img-wrapper ${styles['img-wrapper']}`}
					>
						<SlideMedia
							id={image.id}
							asset={{
								type: 'image',
								...image,
							}}
						/>
					</div>
				)}
				<div className={`content ${styles.content}`}>
					<WrapLink
						className={`title-link ${styles['title-link']}`}
						link={link}
					>
						<Text
							as={`h${heading}`}
							variant='displayXs'
							weight='semibold'
							className={`title ${styles.title}`}
							{...injectDangerousHtml(title)}
						/>
					</WrapLink>
					<div className={`meta ${styles.meta}`}>
						{!!pageType && (
							<Text
								as='span'
								variant='bodyXs'
								weight='bold'
								className={`page-type ${styles['page-type']}`}
							>
								{pageType}
							</Text>
						)}{' '}
						<Text
							as='span'
							variant='bodyXs'
							weight='medium'
							className={`path ${styles.path}`}
						>
							{' '}
							-{' '}
							<span {...injectDangerousHtml(pathname)} />
						</Text>
					</div>
					<LineClamp
						maxLine={3}
						className={styles['description-clamp']}
					>
						<Text
							as='p'
							className={`description ${styles.description}`}
							variant='bodyMd'
							weight='regular'
							{...injectDangerousHtml(description)}
						/>
					</LineClamp>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default SearchResultSlide;
