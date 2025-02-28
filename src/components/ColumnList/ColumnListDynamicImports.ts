import { lazy } from 'react';
import type { ColumnListComponentType } from './types';
import type { CardProps } from '../Card';
import type { CoverProps } from '../Cover';
import type { TidbitProps } from '../Tidbit';
import type { TileProps } from '../Tile';
import type { IconTileProps } from '../IconTile';
import type { PostcardProps } from '../Postcard';
import type { ImageTidbitProps } from '../ImageTidbit';
import type { IconTidbitProps } from '../IconTidbit';
import type { DateTidbitProps } from '../DateTidbit';

type ComponentProps =
	| CardProps
	| CoverProps
	| TidbitProps
	| TileProps
	| IconTileProps
	| PostcardProps
	| ImageTidbitProps
	| IconTidbitProps
	| DateTidbitProps;

type DynamicComponentType = React.LazyExoticComponent<
	React.ComponentType<ComponentProps>
> | null;

const loadColumnListComponent = (
	type: ColumnListComponentType,
): DynamicComponentType => {
	switch (type) {
		case 'card':
			return lazy(
				() => import('../Card'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'cover':
			return lazy(
				() => import('../Cover'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'tidbit':
			return lazy(
				() => import('../Tidbit'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'tile':
			return lazy(
				() => import('../Tile'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'iconTile':
			return lazy(
				() => import('../IconTile'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'postcard':
			return lazy(
				() => import('../Postcard'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'imageTidbit':
			return lazy(
				() => import('../ImageTidbit'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'iconTidbit':
			return lazy(
				() => import('../IconTidbit'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		case 'dateTidbit':
			return lazy(
				() => import('../DateTidbit'),
			) as React.LazyExoticComponent<
				React.ComponentType<ComponentProps>
			>;
		default:
			return null;
	}
};

export default loadColumnListComponent;
