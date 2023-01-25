import React, { Children, forwardRef } from 'react';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper';

import './Slider.reset.css';
import type { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Slider.module.css';

export type SliderProps = {
	// slidesToShow?: number;
	// showThumbnails?: boolean;
	// showPreviewSlides?: boolean;
	showDots?: boolean;
	// gap?: number;
} & SVComponentWithChildren;

const Slider = forwardRef<SwiperRef, SliderProps>(function Slider(
	{
		// slidesToShow = 1,
		// showThumbnails = false,
		// showPreviewSlides = false,
		showDots = false,
		// gap = 24,
		className = '',
		children,
	}: SliderProps,
	ref,
) {
	const classes = getClasses({
		classes: ['slider', 'swiper', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const modules = [Navigation];
	if (showDots) {
		modules.push(Pagination);
	}

	const pagination = {
		clickable: true,
	};

	const childrenArray = Children.toArray(children);

	return (
		<Swiper
			navigation
			pagination={showDots ? pagination : undefined}
			modules={modules}
			className={classes}
			ref={ref}
		>
			{Children.map(childrenArray, (child) => (
				<SwiperSlide>{child}</SwiperSlide>
			))}
		</Swiper>
	);
});

export default Slider;
