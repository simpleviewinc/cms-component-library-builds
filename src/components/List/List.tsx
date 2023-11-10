import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './List.module.css';
import ErrorBoundary from '../ErrorBoundary';

// List
export type ListProps = {
	/**
	 * Sets the list type: `<ol>` or `<ul>`
	 */
	type?: 'ordered' | 'unordered';
	/**
	 * Sets whether to show list markers (e.g. numbers in an ordered list)
	 */
	showListMarkers?: boolean;
} & SVComponentWithChildren;
export type OrderedListProps = ListProps &
	React.HTMLAttributes<HTMLOListElement>;
export type UnorderedListProps = ListProps &
	React.HTMLAttributes<HTMLUListElement>;

// ListItem
export type ListItemProps = SVComponentWithChildren &
	React.HTMLAttributes<HTMLLIElement>;

/**
 * The List component creates an ordered or unordered list as well as any sublists provided in the `children` prop
 */
export const List = forwardRef<
	HTMLOListElement,
	OrderedListProps | UnorderedListProps
>(function List(
	{
		children,
		type = 'unordered',
		showListMarkers = false,
		className = '',
		...props
	},
	ref,
) {
	const Component = type === 'unordered' ? 'ul' : 'ol';
	const classes = getClasses({
		classes: ['list', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='List'>
			<Component
				ref={ref}
				className={classes}
				data-show-markers={showListMarkers}
				{...props}
			>
				{children}
			</Component>
		</ErrorBoundary>
	);
});

/**
 * The ListItem component creates an `<li>` element to be inserted into the List component (or another ordered or unordered list)
 */
export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
	function ListItem({ children, className = '', ...props }, ref) {
		const classes = getClasses({
			classes: ['list-item', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<li
				ref={ref}
				className={classes}
				{...props}
			>
				{children}
			</li>
		);
	},
);
