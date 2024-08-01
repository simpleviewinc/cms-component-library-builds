import React, {
	forwardRef,
	Suspense,
	useEffect,
	useState,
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
import loadStyles from './RowDynamicModulesImport';

export const componentTypeArray = [
	'card',
	'cover',
	'tidbit',
	'tile',
	'iconTile',
	'postcard',
	'imageTidbit',
	'iconTidbit',
	'dateTidbit',
] as const;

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
	componentType: (typeof componentTypeArray)[number];
	/**
	 * If it is a carousel, it will render all data objects passed in
	 */
	isCarousel?: boolean;
	/**
	 * This number will determine the number of slides to be displayed if `isCarousel: true`.
	 */
	slidesToShowinCarousel?: number;
} & SVComponent &
	CardProps &
	CoverProps &
	TidbitProps &
	TileProps &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/*
 * Row component test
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
		hidePhotoCredit: photoCredit,
		hidePhotoCredit,
		hidePhotoCreditIcon,
		listingsCategoryMap,
		isCarousel = false,
		slidesToShowinCarousel = 0,
		...args
	},
	ref,
) {
	let filteredData = dataArray;
	if (
		!isCarousel &&
		dataArray.length > MaxSlideCount[componentType]
	) {
		filteredData = dataArray.slice(0, MaxSlideCount[componentType]);
	}
	console.log('filteredData', filteredData);
	const [additionalStyles, setAdditionalStyles] = useState<{
		[key: string]: string;
	} | null>(null);

	useEffect(() => {
		let isMounted = true;

		const fetchStyles = async () => {
			const module = await loadStyles(componentType);
			console.log('module', module);
			if (isMounted && module) {
				setAdditionalStyles(module.default);
				console.log('this is a test that is working');
				console.log(
					'additionalStyles',
					module.default?.component,
					module.default?.active,
				);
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
			isCarousel ? 'carousel' : '',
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
			hidePhotoCredit: photoCredit,
			hidePhotoCreditIcon,
		},
		componentType,
	);

	console.log('filteredProps', filteredProps);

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
	console.log('styles', styles.component);
	return (
		<ErrorBoundary name={`Row ${componentType}`}>
			<Suspense fallback={<div>Loading...</div>}>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<div className={styles.heading}>
						{rowTitle && (
							<Text
								className={styles['row-title']}
								as={`h${rowHeading}`}
								variant='displayXs'
								weight='semibold'
							>
								{rowTitle}
							</Text>
						)}
						{rowLink && buttonLabel && (
							<WrapLink link={rowLink}>
								<Button {...buttonDetails}>
									{buttonLabel}
								</Button>
							</WrapLink>
						)}
					</div>
					<div className={styles['row-wrapper']}>
						{filteredData.map(
							(datum: DataType, i: number) => (
								<Component
									key={`${datum.type}-${datum.recid}`}
									listingsCategoryMap={
										listingsCategoryMap
									}
									data={datum}
									{...filteredProps}
								/>
							),
						)}
					</div>
				</div>
			</Suspense>
		</ErrorBoundary>
	);
});

export default Rows;
