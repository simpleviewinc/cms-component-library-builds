import React, {
	Suspense,
	useEffect,
	useState,
	useId,
	ComponentProps,
} from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import rowComponentMap from './rowComponentMap';
import { RowComponentKey, RowComponentMap } from './types';
import loadStyles from './RowDynamicModulesImport';
import styles from './Rows.module.css';

export const maxSlideCount: Record<RowComponentKey, number> = {
	card: 5,
	cover: 4,
	tidbit: 4,
	tile: 7,
	iconTile: 7,
	postcard: 3,
	imageTidbit: 3,
	iconTidbit: 3,
	dateTidbit: 3,
};

export type RowsProps<T extends RowComponentKey = RowComponentKey> = {
	/**
	 * The data array to render
	 */
	dataArray: ComponentProps<RowComponentMap[T]>[];
	/**
	 * The title for the heading area
	 */
	rowTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	rowButtonName?: string;
	/**
	 * The link props for the view all button
	 */
	rowLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	rowLinkEndIcon?: IconProps;
	/**
	 * The heading of the row component
	 */
	rowHeading?: HeadingType;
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
 * Takes an array of data and renders it as a row of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
const Rows = ({
	className = '',
	rowTitle,
	rowHeading = 2,
	rowLink,
	rowLinkEndIcon = {
		def: faChevronRight,
		iconSize: 'sm',
	},
	rowButtonName: buttonLabel = 'View All',
	dataArray,
	componentType,
	fullwidth,
	ref,
	...args
}: RowsProps) => {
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

	const filteredData = dataArray.slice(
		0,
		maxSlideCount[componentType],
	);

	const Component = rowComponentMap[
		componentType
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	] as React.ComponentType<any>;

	if (
		!Component ||
		filteredData.length === 0 ||
		dataArray.length === 0
	) {
		return <div />;
	}

	const classes = getClasses({
		classes: [
			'rows',
			fullwidth ? 'full-width' : 'contained-width',
			componentType,
			`slide-count-${filteredData.length}`,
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

	const rowWrapperClasses = [
		styles['row-wrapper'],
		additionalStyles?.['row-wrapper'],
		styles['container-wrapper'],
	];

	return (
		<ErrorBoundary name={`Row ${componentType}`}>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				<CollectionHeader
					title={rowTitle}
					heading={rowHeading}
					link={rowLink}
					linkEndIcon={rowLinkEndIcon}
					buttonName={buttonLabel}
					separator={componentType === 'tidbit'}
				/>
				<div className={rowWrapperClasses.join(' ')}>
					<Suspense fallback={<div />}>
						{filteredData.map((datum, index) => (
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
					</Suspense>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default Rows;
