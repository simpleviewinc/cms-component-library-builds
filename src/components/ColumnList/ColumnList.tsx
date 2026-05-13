import React, {
	Suspense,
	useEffect,
	useState,
	useId,
	ComponentProps,
} from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type {
	ColumnListComponentKey,
	ColumnListComponentMap,
} from './types';
import type { CollectionHeaderProps } from '../CollectionHeader/CollectionHeader';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import columnListComponentMap from './columnListComponentMap';
import styles from './ColumnList.module.css';
import loadStyles from './ColumnListDynamicModulesImport';

export type ColumnListProps<
	T extends ColumnListComponentKey = ColumnListComponentKey,
> = {
	/**
	 * The data array to render
	 */
	dataArray: ComponentProps<ColumnListComponentMap[T]>[];
	/**
	 * The title for the heading area
	 */
	columnListTitle?: CollectionHeaderProps['title'];
	/**
	 * The view all button name for the heding area
	 */
	columnListButtonName?: CollectionHeaderProps['buttonName'];
	/**
	 * The link props for the view all button
	 */
	columnListLink?: CollectionHeaderProps['link'];
	/**
	 * The end icon for the view all button
	 */
	columnListLinkEndIcon?: CollectionHeaderProps['linkEndIcon'];
	/**
	 * The heading of the column list component
	 */
	columnListHeading?: CollectionHeaderProps['heading'];
	/**
	 * The type of component to render
	 */
	componentType: T;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponentWithRef;

/**
 * Takes an array of data and renders it as a single column of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 */

const ColumnList = ({
	className = '',
	columnListTitle,
	columnListHeading = 2,
	columnListLink,
	columnListLinkEndIcon = {
		def: faChevronRight,
		iconSize: 'sm',
	},
	columnListButtonName: buttonLabel = 'View All',
	dataArray,
	componentType,
	fullwidth,
	ref,
	...args
}: ColumnListProps) => {
	const ID = useId();
	const [additionalStyles, setAdditionalStyles] = useState<{
		[key: string]: string;
	} | null>(null);

	useEffect(() => {
		const fetchStyles = async () => {
			const module = await loadStyles(componentType);
			if (module) {
				setAdditionalStyles(module.default);
			}
		};
		fetchStyles();
	}, [componentType]);

	const Component = columnListComponentMap[
		componentType
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	] as React.ComponentType<any>;

	const classes = getClasses({
		classes: [
			'column-list',
			fullwidth ? 'full-width' : 'contained-width',
			componentType,
			...className.trim().split(' '),
		],
		cssModules: additionalStyles
			? [styles, additionalStyles]
			: [styles],
	});

	if (
		typeof process !== 'undefined' &&
		process?.env?.NODE_ENV !== 'production'
	) {
		if (!Component) {
			// eslint-disable-next-line no-console
			console.warn(
				`The entered componentType is not matching a valid component.`,
			);
		}
		if (dataArray.length <= 0) {
			// eslint-disable-next-line no-console
			console.warn(
				`There should be at least one slide to render.`,
			);
		}
	}

	if (!Component || dataArray.length === 0) {
		return <div />;
	}

	const columnListWrapperClasses = [
		styles['column-list-wrapper'],
		styles['container-wrapper'],
		additionalStyles?.['column-list-wrapper'],
	];

	return (
		<ErrorBoundary name={`Column List ${componentType}`}>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				<CollectionHeader
					title={columnListTitle}
					heading={columnListHeading}
					link={columnListLink}
					linkEndIcon={columnListLinkEndIcon}
					buttonName={buttonLabel}
				/>
				<Suspense fallback={<div />}>
					<div className={columnListWrapperClasses.join(' ')}>
						{dataArray.map((datum, index) => (
							<div
								className={styles['container-root']}
								key={`${ID}-${
									'id' in datum ? datum.id : index
								}`}
							>
								{React.createElement(Component, {
									className:
										styles['component-container'],
									...datum,
								})}
							</div>
						))}
					</div>
				</Suspense>
			</div>
		</ErrorBoundary>
	);
};

export default ColumnList;
