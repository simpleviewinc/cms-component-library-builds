import React, {
	forwardRef,
	Suspense,
	useEffect,
	useState,
	useId,
} from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent, HeadingType } from '../../types/shared';
import styles from './Rows.module.css';
import { getClasses } from '../../lib/componentLib';
import { DataType } from '../../types/data-types';
import loadRowComponent from './RowDynamicImports';
import useFilteredProps from './RowFilteredProps';
import { LinkAsset, WrapLink } from '../Link';
import Button, { ButtonProps } from '../Button';
import { Text } from '../Text';
import { CardProps } from '../Card';
import { CoverProps } from '../Cover';
import { TidbitProps } from '../Tidbit';
import { TileProps } from '../Tile';
import type { ComponentType } from './types';
import { IconTileProps } from '../IconTile';
import { PostcardProps } from '../Postcard';
import { ImageTidbitProps } from '../ImageTidbit';
import loadStyles from './RowDynamicModulesImport';

export enum MaxSlideCount {
	'card' = 5,
	'cover' = 4,
	'tidbit' = 4,
	'tile' = 7,
	'iconTile' = 7,
	'postcard' = 3,
	'imageTidbit' = 3,
	// 'iconTidbit' = 3,
	// 'dateTidbit' = 3,
}
type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;
export type RowsProps = {
	dataArray: DataType[];
	/**
	 * The array of object representing the data to display. Could be from a slide or a feed.
	 */
	rowTitle?: string;
	/**
	 * The array of object representing the data to display. Could be from a slide or a feed.
	 */
	rowLink?: LinkAsset;
	/**
	 * The button label
	 */
	rowButtonLabel?: string;
	/**
	 * The button props
	 */
	buttonDetails?: ButtonProps;
	/**
	 * The heading of the row component
	 */
	rowHeading?: HeadingType;
	/**
	 * The type of component to render
	 */
	componentType: ComponentType;
} & SVComponent &
	Optional<CardProps, 'data'> &
	Optional<CoverProps, 'data'> &
	Optional<TidbitProps, 'data'> &
	Optional<TileProps, 'data'> &
	Optional<IconTileProps, 'data'> &
	Optional<PostcardProps, 'data'> &
	Optional<ImageTidbitProps, 'data'> &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Takes an array of data and renders it as a row of components
 * of given componentType. It also can optionally render a heading area
 * with title and button.
 */
const Rows = forwardRef<HTMLDivElement, RowsProps>(function Rows(
	{
		className = '',
		rowTitle,
		rowHeading = 2,
		rowLink,
		buttonDetails = {
			size: 'small',
			endIcon: { name: 'chevron-right', appearance: 'regular' },
			label: 'View All',
			variant: 'linkGray',
		},
		rowButtonLabel: buttonLabel = 'View All',
		dataArray,
		componentType,
		sizeVariant,
		hidePhotoCredit,
		hidePhotoCreditIcon,
		listingsCategoryMap,
		...args
	},
	ref,
) {
	const filteredData = dataArray.slice(
		0,
		MaxSlideCount[componentType as keyof typeof MaxSlideCount],
	);
	const ID = useId();
	const [additionalStyles, setAdditionalStyles] = useState<{
		[key: string]: string;
	} | null>(null);

	useEffect(() => {
		let isMounted = true;

		const fetchStyles = async () => {
			const module = await loadStyles(componentType);
			if (isMounted && module) {
				setAdditionalStyles(module.default);
			}
		};
		fetchStyles();

		return () => {
			isMounted = false;
		};
	}, [componentType]);

	const classes = getClasses({
		classes: [
			'rows',
			componentType,
			`slide-count-${filteredData.length}`,
			...className.trim().split(' '),
		],
		cssModules: additionalStyles
			? [styles, additionalStyles]
			: [styles],
	});

	const Component = loadRowComponent(componentType);
	const filteredProps = useFilteredProps(
		{
			sizeVariant,
			hidePhotoCredit,
			hidePhotoCreditIcon,
		},
		componentType,
	);

	if (!Component) {
		return <div />;
	}
	if (process.env.NODE_ENV !== 'production') {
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
	];

	return (
		<ErrorBoundary name={`Row ${componentType}`}>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				{rowTitle && (
					<div className={styles['row-heading']}>
						<Text
							className={styles['row-title']}
							as={`h${rowHeading}`}
							variant='displayXs'
							weight='semibold'
						>
							{rowTitle}
						</Text>
						{rowLink && buttonLabel && (
							<WrapLink link={rowLink}>
								<Button {...buttonDetails}>
									{buttonLabel}
								</Button>
							</WrapLink>
						)}
					</div>
				)}

				<Suspense fallback={<div>Loading...</div>}>
					<div className={rowWrapperClasses.join(' ')}>
						{filteredData.map((datum: DataType) => (
							<Component
								key={`${ID}-${datum.type}-${datum.recid}`}
								listingsCategoryMap={
									listingsCategoryMap
								}
								data={datum}
								{...filteredProps}
							/>
						))}
					</div>
				</Suspense>
			</div>
		</ErrorBoundary>
	);
});

export default Rows;
