import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import OverflowNavbar, { OverflowNavbarProps } from '../OverflowNavbar';
import * as DataTypes from '../../types/data-types';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import Postcard from '../Postcard';
import styles from './PageBlogIndex.module.css';

export type PageBlogIndexProps = {
	/**
	 * Settings for the Overflow Navbar component
	 */
	navProps?: OverflowNavbarProps;
	/**
	 * Settings for the Paginated Slides component
	 */
	paginationProps?: Omit<PaginatedSlidesProps, 'children'>;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
	/**
	 * Blog Posts
	 */
	posts?: DataTypes.DataType[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Displays a list of blog posts with optional overflow navigation and pagination
 *
 * CSS Variables:
 * - `--blog-index-container-type-override`: Sets the container type on the posts div
 * - `--blog-index-container-name-override`: Sets the container name on the posts div
 * - `--blog-index-padding-inline-override`: Sets the inline padding of the posts div
 * - `--blog-index-max-width-override`: Sets the max width of the posts div
 */
const PageBlogIndex = forwardRef<HTMLDivElement, PageBlogIndexProps>(
	function PageBlogIndex(
		{
			navProps,
			paginationProps,
			listingsCategoryMap,
			posts,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'page-blog-index',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='PageBlogIndex'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{!!navProps && (
						<div className={`nav ${styles.nav}`}>
							<OverflowNavbar {...navProps} />
						</div>
					)}
					{!!posts && (
						<div className={`posts ${styles.posts}`}>
							<PaginatedSlides {...paginationProps}>
								{posts.map((post) => (
									<Postcard
										key={post.recid || post.title}
										listingsCategoryMap={
											listingsCategoryMap
										}
										data={post}
									/>
								))}
							</PaginatedSlides>
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default PageBlogIndex;
