import React, { forwardRef } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './List.module.css';

// List
type ListProps = {
	type?: 'ordered' | 'unordered';
	showListMarkers?: boolean;
} & SVComponentWithChildren;
type OrderedListProps = ListProps &
	React.HTMLAttributes<HTMLOListElement>;
type UnorderedListProps = ListProps &
	React.HTMLAttributes<HTMLUListElement>;

// ListItem
type ListItemProps = SVComponentWithChildren &
	React.HTMLAttributes<HTMLLIElement>;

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
		classes: [
			styles.list,
			showListMarkers ? styles['list--show-markers'] : '',
			className,
		],
		cssModules: [styles],
	});

	return (
		<Component
			ref={ref}
			className={classes}
			data-show-markers={showListMarkers}
			{...props}
		>
			{children}
		</Component>
	);
});

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
	function ListItem({ children, className = '', ...props }, ref) {
		const classes = getClasses({
			classes: [styles.list__item, className],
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
