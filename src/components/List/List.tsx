import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './List.module.css';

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
} & Omit<SVComponentWithChildrenAndRef<'ol'>, 'type'>;
export type OrderedListProps = ListProps;
export type UnorderedListProps = ListProps;

// ListItem
export type ListItemProps = SVComponentWithChildrenAndRef<'li'>;

/**
 * The List component creates an ordered or unordered list as well as any sublists provided in the `children` prop
 */
export const List = ({
	children,
	type = 'unordered',
	showListMarkers = false,
	className = '',
	ref,
	...props
}: OrderedListProps | UnorderedListProps) => {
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
};

/**
 * The ListItem component creates an `<li>` element to be inserted into the List component (or another ordered or unordered list)
 */
export const ListItem = ({
	children,
	className = '',
	ref,
	...props
}: ListItemProps) => {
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
};
