import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import HighlightCardSlide, {
	HighlightCardSlideProps,
} from './HighlightCardSlide';
import eventCollectionTestData from '../../../utils/test-data/collections/EventCollectionTestData';
import lodgingCollectionTestData from '../../../utils/test-data/collections/LodgingCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../../utils/test-data/collections/MediaGalleryCollectionTestData';

export default {
	title: 'Widgets/Highlight Card Slide',
	component: HighlightCardSlide,
} as Meta<typeof HighlightCardSlide>;

type HighlightCardSlidePropsWithWidth = HighlightCardSlideProps & {
	width: number;
};

const Template: StoryFn<HighlightCardSlidePropsWithWidth> = (
	args: HighlightCardSlidePropsWithWidth,
) => {
	const { width, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<HighlightCardSlide {...rest} />
		</div>
	);
};
const widthControl = {
	width: {
		control: {
			type: 'number',
			min: 170,
			max: 2000,
			step: 50,
		},
		description:
			'For Storybook testing only and is not a part of the HighlightCardSlide component. Sets the max-width (px) of the parent container.',
	},
};

export const Standard = Template.bind({});
Standard.args = {
	title: lodgingCollectionTestData[0].title,
	description: lodgingCollectionTestData[0].description,
	url: lodgingCollectionTestData[0].link.url,
	assetSource:
		lodgingCollectionTestData[0].asset?.resource?.raw.public_id,
	assetAltText: lodgingCollectionTestData[0].asset?.alt_text,
	buttonText: 'Button CTA',
	width: 600,
};
Standard.argTypes = widthControl;

export const MediaGallery = Template.bind({});
MediaGallery.args = {
	title: mediaGalleryAlbumCollectionTestData[0].title,
	description: mediaGalleryAlbumCollectionTestData[0].description,
	url: mediaGalleryAlbumCollectionTestData[0].link?.url,
	assetSource:
		mediaGalleryAlbumCollectionTestData[0].asset?.resource_raw
			?.secure_url,
	assetAltText:
		mediaGalleryAlbumCollectionTestData[0].asset?.alt_text,
	buttonText: 'Media Button CTA',
	width: 600,
};
MediaGallery.argTypes = widthControl;

export const Event = Template.bind({});
Event.args = {
	title: eventCollectionTestData[0].title,
	description: eventCollectionTestData[0].description,
	url: eventCollectionTestData[0].link.url,
	assetSource:
		eventCollectionTestData[0].asset?.resource?.raw.public_id,
	assetAltText: eventCollectionTestData[0].asset?.alt_text,
	date: eventCollectionTestData[0].nextDate,
	buttonText: 'Event Button CTA',
	width: 600,
};
Event.argTypes = widthControl;
