import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import {
	faCat,
	faLeaf,
	faSparkles,
	faStar,
} from '@fortawesome/pro-solid-svg-icons';
import TrailDetail, { TrailDetailProps } from './TrailDetail';
import { Text } from '../Text';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import {
	mediaGallery,
	accommodation,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
} from '../../utils/test-data';
import styles from './TrailDetail.module.css';

export default {
	title: 'Widgets/Trail Detail',
	component: TrailDetail,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof TrailDetail>;

const sliderItems = [
	slide,
	accommodation,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
	mediaGalleryTall,
];

const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: item.asset.videourl || item.asset.thumbnail,
	type: item.asset.type,
	defaultImage: item.asset.thumbnail,
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	credit: item.credit,
}));

const Template: StoryFn<typeof TrailDetail> = (
	args: TrailDetailProps,
) => {
	return <TrailDetail {...args} />;
};

export const Trail = Template.bind({});
Trail.args = {
	data: trailCollectionTestData[1],
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	region: 'Oro Valley',
};

export const TrailCustom = Template.bind({});
TrailCustom.args = {
	data: trailCollectionTestData[1],
	sliderMedia: {
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
	useMapPlaceholder: true,
	detailTextOverride: (
		<div className={styles['content-header']}>
			{trailCollectionTestData[1].title && (
				<Text
					className={styles.title}
					variant='displayXs'
					weight='bold'
					as='h1'
				>
					{trailCollectionTestData[1].title}
				</Text>
			)}
			<Text
				className={styles.cat}
				variant='textSm'
				weight='medium'
			>
				Oro Valley, AZ
			</Text>
		</div>
	),
	accordionTabs: [
		{
			id: '1',
			label: 'Overview Override',
			children:
				"Galaxies encyclopaedia galactica hundreds of thousands courage of our questions the ash of stellar alchemy finite but unbounded. Dream of the mind's eye the sky calls to us gathered by gravity not a sunrise but a galaxyrise the sky calls to us made in the interiors of collapsing stars. At the edge of forever two ghostly white figures in coveralls and helmets are softly dancing preserve and cherish that pale blue dot the only home we've ever known the only home we've ever known preserve and cherish that pale blue dot and billions upon billions upon billions upon billions upon billions upon billions upon billions.",
		},
	],
	defaultOpenAccordionTab: '1',
	imageExpandButtonText: 'Expand Gallery',
	imageExpandButtonIcon: faCat,
	mapExpandButtonText: 'Expand Map',
	mapExpandButtonIcon: faStar,
	shareButtonProps: {
		colorVariant: 'light',
		popoverArgs: {
			placement: {
				anchor: 'relative',
				position: 'left',
				alignment: 'center',
				gap: 5,
			},
			dismiss: 'manual',
		},
		buttonIcon: {
			def: faSparkles,
		},
	},
	mapPlaceholderProps: {
		buttonText: 'Open Map',
		placeholderImage: {
			altText: 'Map Placeholder Override',
			defaultSource: {
				imageUrl:
					'https://images.unsplash.com/photo-1525498128493-380d1990a112?q=80&auto=format&fit=crop',
			},
			id: 'placeholder',
		},
		variant: 'secondaryGray',
		startIcon: { def: faLeaf },
	},
};
