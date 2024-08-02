import { CardProps } from '../Card';
import { CoverProps } from '../Cover';
import { TidbitProps } from '../Tidbit';
import { TileProps } from '../Tile';
import { IconTileProps } from '../IconTile';
import { PostcardProps } from '../Postcard';
import { ImageTidbitProps } from '../ImageTidbit';
import { IconTidbitProps } from '../IconTidbit';
import { DateTidbitProps } from '../DateTidbit';

type ComponentPropsMapping = {
	card: Omit<CardProps, 'data' | 'listingsCategoryMap'>;
	cover: Omit<CoverProps, 'data' | 'listingsCategoryMap'>;
	tidbit: Omit<TidbitProps, 'data' | 'listingsCategoryMap'>;
	tile: Omit<TileProps, 'data' | 'listingsCategoryMap'>;
	iconTile: Omit<IconTileProps, 'data' | 'listingsCategoryMap'>;
	postcard: Omit<PostcardProps, 'data' | 'listingsCategoryMap'>;
	imageTidbit: Omit<ImageTidbitProps, 'data' | 'listingsCategoryMap'>;
	iconTidbit: Omit<IconTidbitProps, 'data' | 'listingsCategoryMap'>;
	dateTidbit: Omit<DateTidbitProps, 'data' | 'listingsCategoryMap'>;
};

const componentPropsKeys: {
	[K in keyof ComponentPropsMapping]: (keyof ComponentPropsMapping[K])[];
} = {
	card: ['heading', 'photoCredit', 'hidePhotoCreditIcon'],
	cover: [
		'heading',
		'sizeVariant',
		'hidePhotoCredit',
		'hidePhotoCreditIcon',
	],
	tidbit: ['heading'],
	tile: ['heading'],
	iconTile: ['heading'],
	postcard: ['heading'],
	imageTidbit: ['heading', 'sizeVariant', 'hidePhotoCredit'],
	iconTidbit: ['title', 'icon'],
	dateTidbit: [
		'title',
		'heading',
		'sizeVariant',
		'description',
		'date',
		'startDate',
		'endDate',
	],
};

type FilteredProps<T extends keyof ComponentPropsMapping> = Partial<
	ComponentPropsMapping[T]
>;

const useFilteredProps = <T extends keyof ComponentPropsMapping>(
	props: ComponentPropsMapping[T],
	type: T,
): FilteredProps<T> => {
	const keys = componentPropsKeys[type];
	return keys.reduce((acc, key) => {
		if (key in props) {
			acc[key] = props[key];
		}
		return acc;
	}, {} as Partial<ComponentPropsMapping[T]>) as FilteredProps<T>;
};

export default useFilteredProps;
