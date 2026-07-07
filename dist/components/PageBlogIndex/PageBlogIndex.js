import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import OverflowNavbar from '../OverflowNavbar';
import PaginatedSlides from '../PaginatedSlides';
import Postcard from '../Postcard';
import styles from './PageBlogIndex.module.css';
/**
 * Displays a list of blog posts with optional overflow navigation and pagination
 *
 * CSS Variables:
 * - `--blog-index-container-type-override`: Sets the container type on the posts div
 * - `--blog-index-container-name-override`: Sets the container name on the posts div
 * - `--blog-index-padding-inline-override`: Sets the inline padding of the posts div
 * - `--blog-index-max-width-override`: Sets the max width of the posts div
 */
const PageBlogIndex = ({ navProps, paginationProps, posts, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['page-blog-index', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'PageBlogIndex' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            !!navProps && (React.createElement("div", { className: `nav ${styles.nav}` },
                React.createElement(OverflowNavbar, { ...navProps }))),
            (posts === null || posts === void 0 ? void 0 : posts.length) && (React.createElement("div", { className: `posts ${styles.posts}` },
                React.createElement(PaginatedSlides, { ...paginationProps }, posts.map((post) => (React.createElement(Postcard, { key: post.id || post.title, ...post })))))))));
};
export default PageBlogIndex;
