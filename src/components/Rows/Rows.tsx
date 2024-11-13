import React, {
	forwardRef,
	Suspense,
	useEffect,
	useState,
	useId,
} from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { DataType } from '../../types/data-types';
import loadRowComponent from './RowDynamicImports';
import Link, { LinkProps } from '../Link';
import { Text } from '../Text';
import { CardProps } from '../Card';
import { CoverProps } from '../Cover';
import { TidbitProps } from '../Tidbit';
import { IconTidbitProps } from '../IconTidbit';
import { TileProps } from '../Tile';
import { DateTidbitProps } from '../DateTidbit';
import type { RowComponentType } from './types';
import { IconTileProps } from '../IconTile';
import { PostcardProps } from '../Postcard';
import { ImageTidbitProps } from '../ImageTidbit';
import loadStyles from './RowDynamicModulesImport';
import Icon, { IconProps } from '../Icon';
import styles from './Rows.module.css';

export enum MaxSlideCount {
	'card' = 5,
	'cover' = 4,
	'tidbit' = 4,
	'tile' = 7,
	'iconTile' = 7,
	'postcard' = 3,
	'imageTidbit' = 3,
	'iconTidbit' = 3,
	'dateTidbit' = 3,
}
type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;
export type RowsProps = {
	/**
	 * The data array to render
	 */
	dataArray: DataType[];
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
	componentType: RowComponentType;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
} & SVComponent &
	Omit<Optional<CardProps, 'data'>, 'photoCredit'> &
	Optional<CoverProps, 'data'> &
	Optional<TidbitProps, 'data'> &
	Optional<TileProps, 'data'> &
	Optional<IconTileProps, 'data'> &
	Optional<PostcardProps, 'data'> &
	Optional<IconTidbitProps, 'data'> &
	Optional<ImageTidbitProps, 'data'> &
	Optional<DateTidbitProps, 'data'> &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Takes an array of data and renders it as a row of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
const Rows = forwardRef<HTMLDivElement, RowsProps>(function Rows(
	{
		className = '',
		rowTitle,
		rowHeading = 2,
		rowLink: linkDetails = {
			size: 'small',
			variant: 'linkGray',
		},
		rowLinkEndIcon = {
			name: 'chevron-right',
			appearance: 'solid',
			iconSize: 'sm',
		},
		rowButtonName: buttonLabel = 'View All',
		dataArray,
		componentType,
		listingsCategoryMap,
		fullwidth,
		...args
	},
	ref,
) {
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
		MaxSlideCount[componentType as keyof typeof MaxSlideCount],
	);

	const Component = loadRowComponent(componentType);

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
				{!!rowTitle && (
					<div className={styles['row-heading']}>
						<Text
							className={`${styles['row-title']}`}
							as={`h${rowHeading}`}
							variant='displayXs'
							weight='semibold'
						>
							{rowTitle}
						</Text>
						{!!linkDetails.to && (
							<Link
								{...linkDetails}
								to={linkDetails.to}
								size={linkDetails.size || 'small'}
								variant={
									linkDetails.variant || 'linkGray'
								}
							>
								{buttonLabel}
								{rowLinkEndIcon && (
									<Icon {...rowLinkEndIcon} />
								)}
							</Link>
						)}
					</div>
				)}

				<Suspense fallback={<div />}>
					<div className={rowWrapperClasses.join(' ')}>
						{filteredData.map((datum: DataType) => (
							<div
								className={styles['container-root']}
								key={`${ID}-${datum.type}-${datum.recid}`}
							>
								<Component
									className={
										styles['component-container']
									}
									listingsCategoryMap={
										listingsCategoryMap
									}
									data={datum}
									{...args}
								/>
							</div>
						))}
					</div>
				</Suspense>
			</div>
		</ErrorBoundary>
	);
});

export default Rows;
