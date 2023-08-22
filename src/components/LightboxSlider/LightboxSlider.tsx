import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import Slider from '../Slider';
import Image from '../Image';
import LightboxVideo from '../LightboxVideo';
import { Text } from '../Text';
import styles from './LightboxSlider.module.css';

export type LightboxSliderItemType = {
	_id: string;
	source: string;
	type: 'image' | 'video';
	caption?: string;
};

export type LightboxSliderProps = {
	items: LightboxSliderItemType[];
} & SVComponentWithChildren;

const LightboxSlider = forwardRef<HTMLDivElement, LightboxSliderProps>(
	function LightboxSlider({ items, className = '' }, ref) {
		function resolveSliderItemComponent(
			item: LightboxSliderItemType,
		) {
			switch (item.type) {
				case 'image':
					return (
						<div key={item._id}>
							<Image
								defaultSource={{
									imageUrl: item.source,
								}}
							/>
							<Text variant='lightBoxCaption'>
								{item.caption}
							</Text>
						</div>
					);
				case 'video':
					return (
							<LightboxVideo
								key={item._id}
								source={item.source}
								caption={item.caption}
							/>
					);
				default:
					return (
						<div key={item._id}>
							{/** No type found for item */}
						</div>
					);
			}
		}

		const classes = getClasses({
			classes: [
				'lightbox-slider',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<Slider
				className={classes}
				slidesPerView={1}
				isLightbox
				ref={ref}
			>
				{items.map((item) => {
					return resolveSliderItemComponent(item);
				})}
			</Slider>
		);
	},
);

export default LightboxSlider;