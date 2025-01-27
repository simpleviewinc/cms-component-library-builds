import type { CarouselComponentType } from './types';

const loadStyles = async (type: CarouselComponentType) => {
	let module;
	switch (type) {
		case 'card':
			module = await import('./styles/CardCarousel.modules.css');
			break;
		case 'cover':
			module = await import('./styles/CoverCarousel.modules.css');
			break;
		case 'tidbit':
			module = await import(
				'./styles/TidbitCarousel.modules.css'
			);
			break;
		case 'tile':
			module = await import('./styles/TileCarousel.modules.css');
			break;
		case 'iconTile':
			module = await import(
				'./styles/IconTileCarousel.modules.css'
			);
			break;
		case 'postcard':
			module = await import(
				'./styles/PostcardCarousel.modules.css'
			);
			break;
		case 'imageTidbit':
			module = await import(
				'./styles/ImageTidbitCarousel.modules.css'
			);
			break;
		case 'iconTidbit':
			module = await import(
				'./styles/IconTidbitCarousel.modules.css'
			);
			break;
		case 'dateTidbit':
			module = await import(
				'./styles/DateTidbitCarousel.modules.css'
			);
			break;
		default:
			module = null;
			break;
	}
	return module;
};

export default loadStyles;
