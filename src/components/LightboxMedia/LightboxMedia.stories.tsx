import React, { useState } from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import LightboxMedia, {
	LightboxMediaContent,
} from './LightboxMedia';
import LightboxButton from '../LightboxButton';
import Image from '../Image';
import {
	mediaGallery,
	lodging,
	restaurant,
	attraction,
	video,
	slide,
	tour,
	mediaGalleryTall,
} from '../../utils/test-data';
import { getAssetUrl } from '../../utils/utils';

export type DemoProps = {
	media: LightboxMediaContent;
};

const Demo = ({
	media = { kind: 'image', id: '1', defaultSource: { url: '' } },
}: DemoProps) => {
	const [lightBoxOpen, setLightBoxOpen] = useState<
		boolean | boolean[]
	>(false);
	const mediaKind = 'kind' in media ? media.kind : 'component';

	return (
		<>
			<div
				style={{
					position: 'relative',
					width: '50%',
					height: '50%',
					margin: '5%',
				}}
			>
				<LightboxButton
					isOpen={lightBoxOpen}
					setIsOpen={setLightBoxOpen}
				>
					<h5>{`Click me, I'm a LightboxMedia ${mediaKind} component`}</h5>
					<Image
						id={mediaGallery.asset._id}
						defaultSource={{
							url: getAssetUrl({
								asset: mediaGallery.asset,
							}),
						}}
					/>
				</LightboxButton>
			</div>
			<LightboxMedia
				isOpen={lightBoxOpen}
				setIsOpen={setLightBoxOpen}
				media={media}
			/>
		</>
	);
};

export default {
	title: 'Widgets/Lightbox/Lightbox Media',
	component: LightboxMedia,
} as Meta<typeof LightboxMedia>;

const Template: StoryFn<DemoProps> = (args) => <Demo {...args} />;

export const WithSingleImage = Template.bind({});
WithSingleImage.args = {
	media: {
		kind: 'image',
		id: '1',
		defaultSource: {
			url: getAssetUrl({ asset: mediaGallery.asset }),
		},
		credit: mediaGallery.credit,
		caption: 'Test caption',
	},
};

export const WithSingleTallImage = Template.bind({});
WithSingleTallImage.args = {
	media: {
		kind: 'image',
		id: '1',
		defaultSource: {
			url: getAssetUrl({ asset: mediaGalleryTall.asset }),
		},
		credit: mediaGalleryTall.credit,
		caption: 'Test caption',
	},
};

export const WithSingleVideo = Template.bind({});
WithSingleVideo.args = {
	media: {
		kind: 'video',
		source: 'https://youtu.be/UYvYYGDJ8Ko',
		caption: 'Test caption',
		isOpen: true,
	},
};

export const WithSlider = Template.bind({});
const sliderItems = [
	slide,
	lodging,
	restaurant,
	attraction,
	video,
	tour,
	mediaGallery,
	mediaGalleryTall,
];
const mappedSliderItems = sliderItems.map((item) => ({
	_id: item._id,
	source: getAssetUrl({ asset: item.asset, isVideo: true }),
	type: item.asset.type,
	defaultImage: getAssetUrl({ asset: item.asset }),
	caption: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	credit: item.credit,
}));

WithSlider.args = {
	media: {
		kind: 'slider',
		items: mappedSliderItems,
		showDots: false,
		isOpen: true,
	},
};
