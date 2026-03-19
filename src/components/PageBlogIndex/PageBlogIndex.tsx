import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import OverflowNavbar, { OverflowNavbarProps } from '../OverflowNavbar';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import Postcard, { PostcardProps } from '../Postcard';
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
	 * Blog Posts displayed as Postcards
	 */
	posts?: PostcardProps[];
} & SVComponentWithRef;

/**
 * Displays a list of blog posts with optional overflow navigation and pagination
 *
 * CSS Variables:
 * - `--blog-index-container-type-override`: Sets the container type on the posts div
 * - `--blog-index-container-name-override`: Sets the container name on the posts div
 * - `--blog-index-padding-inline-override`: Sets the inline padding of the posts div
 * - `--blog-index-max-width-override`: Sets the max width of the posts div
 */
const PageBlogIndex = ({
	navProps,
	paginationProps,
	posts,
	className = '',
	ref,
	...otherProps
}: PageBlogIndexProps) => {
	const classes = getClasses({
		classes: ['page-blog-index', ...className.trim().split(' ')],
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
				{posts?.length && (
					<div className={`posts ${styles.posts}`}>
						<PaginatedSlides {...paginationProps}>
							{posts.map((post) => (
								<Postcard
									key={post.id || post.title}
									{...post}
								/>
							))}
						</PaginatedSlides>
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
};
export default PageBlogIndex;
