import React, {
	forwardRef,
	Suspense,
	useEffect,
	useState,
	useId,
} from 'react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { DataType } from '../../types/data-types';
import type { CardProps } from '../Card';
import type { CoverProps } from '../Cover';
import type { TidbitProps } from '../Tidbit';
import type { IconTidbitProps } from '../IconTidbit';
import type { TileProps } from '../Tile';
import type { DateTidbitProps } from '../DateTidbit';
import type { IconTileProps } from '../IconTile';
import type { PostcardProps } from '../Postcard';
import type { ImageTidbitProps } from '../ImageTidbit';
import type { ColumnListComponentType } from './types';
import type { CollectionHeaderProps } from '../CollectionHeader/CollectionHeader';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import loadColumnListComponent from './ColumnListDynamicImports';
import loadStyles from './ColumnListDynamicModulesImport';
import styles from './ColumnList.module.css';

type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;
export type ColumnListProps = {
	/**
	 * The data array to render
	 */
	dataArray: DataType[];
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
	componentType: ColumnListComponentType;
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
 * Takes an array of data and renders it as a single column of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 */

const ColumnList = forwardRef<HTMLDivElement, ColumnListProps>(
	function ColumnList(
		{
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

		const Component = loadColumnListComponent(componentType);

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
						<div
							className={columnListWrapperClasses.join(
								' ',
							)}
						>
							{dataArray.map((datum: DataType) => (
								<div
									className={styles['container-root']}
									key={`${ID}-${datum.type}-${datum.recid}`}
								>
									<Component
										className={
											styles[
												'component-container'
											]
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
	},
);

export default ColumnList;
