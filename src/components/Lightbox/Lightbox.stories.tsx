import React, { useState } from 'react';
import { Story, Meta } from '@storybook/react';
import Lightbox from './Lightbox';
import Image from '../Image';
import Slider from "../Slider";
import Cover from '../Cover';
import { listingsCategoryMap, accommodation, restaurant, attraction, tour } from '../../utils/test-data';
import { SVComponentWithChildren } from '../../types/shared';

const Demo = ({ children }: SVComponentWithChildren) => {
	const [lightBoxOpen, setLightBoxOpen] = useState(false);

	return (
			<>
				<div
					style={{
						width: '50%',
						height: '50%',
						margin: '5%'
					}}
				>
					<h5>{`Click me, I'm a Lightbox`}</h5>
					<button
						style={{
							background: 'none',
							position: 'absolute',
							top: '0',
							bottom: '0',
							left: '0',
							right: '0',
							zIndex: '5'
						}}
						onClick={() => setLightBoxOpen(true)}
					/>
					{children}
				</div>
				<Lightbox isOpen={lightBoxOpen} setIsOpen={setLightBoxOpen}>
					{children}
				</Lightbox>
			</>
	);
};

const meta: Meta = {
	title: 'Components/Molecules/Lightbox',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'Lightbox is for being a Lightbox'
			},
		},
	},
};

export default meta;

const Template: Story = (args) => <Demo {...args} />;
export const DefaultWithText = Template.bind({});
DefaultWithText.args = {
	children: <Image
			defaultSource={{
				imageUrl: accommodation.asset.thumbnail
			}}
		/>
};

export const DefaultWithSlider = Template.bind({});

DefaultWithSlider.args = {
	children: <Slider>
		<Cover data={accommodation} listingsCategoryMap={listingsCategoryMap} />
		<Cover data={restaurant} listingsCategoryMap={listingsCategoryMap} />
		<Cover data={attraction} listingsCategoryMap={listingsCategoryMap} />
		<Cover data={tour} listingsCategoryMap={listingsCategoryMap} />
	</Slider>
};
