import { lazy } from 'react';
import type { CarouselComponentType } from './types';

const loadCarouselComponent = (type: CarouselComponentType) => {
	switch (type) {
		case 'card':
			return lazy(() => import('../Card'));
		case 'cover':
			return lazy(() => import('../Cover'));
		case 'tidbit':
			return lazy(() => import('../Tidbit'));
		case 'tile':
			return lazy(() => import('../Tile'));
		case 'iconTile':
			return lazy(() => import('../IconTile'));
		case 'postcard':
			return lazy(() => import('../Postcard'));
		case 'imageTidbit':
			return lazy(() => import('../ImageTidbit'));
		case 'iconTidbit':
			return lazy(() => import('../IconTidbit'));
		case 'dateTidbit':
			return lazy(() => import('../DateTidbit'));
		default:
			return null;
	}
};
export default loadCarouselComponent;
