import React, { Children, forwardRef, useState } from 'react';
import { Swiper, SwiperRef, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Thumbs } from 'swiper';
import type { Swiper as SwiperType } from 'swiper/types';

import './Slider.reset.css';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Slider.module.css';

export type SliderProps = {
	slidesToShow?: number;
	showPreviewSlides?: boolean;
	showDots?: boolean;
	gap?: number;
	children: React.ReactElement[];
	thumbnails?: React.ReactElement[];
} & SVComponent;

const Slider = forwardRef<SwiperRef, SliderProps>(function Slider(
	{
		slidesToShow = 1,
		showPreviewSlides = false,
		showDots = false,
		gap = 24,
		className = '',
		children,
		thumbnails,
	}: SliderProps,
	ref,
) {
	const [thumbsSwiper, setThumbsSwiper] = useState<
		SwiperType | undefined
	>(undefined);

	const classes = getClasses({
		classes: ['slider', 'swiper', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const modules = [Navigation];
	if (showDots) {
		modules.push(Pagination);
	}
	if (thumbnails) {
		modules.push(Thumbs);
	}

	const slidesPerView =
		showPreviewSlides && !thumbnails?.length
			? slidesToShow + 0.333
			: slidesToShow;

	const pagination = {
		clickable: true,
	};

	return (
		<>
			<Swiper
				loop
				navigation
				slidesPerView={thumbnails?.length ? 1 : slidesPerView}
				spaceBetween={gap}
				pagination={showDots ? pagination : undefined}
				thumbs={
					thumbnails?.length && !thumbsSwiper?.destroyed
						? { swiper: thumbsSwiper }
						: undefined
				}
				modules={modules}
				className={classes}
				ref={ref}
			>
				{Children.map(children, (child) => (
					<SwiperSlide>{child}</SwiperSlide>
				))}
			</Swiper>
			{thumbnails?.length && (
				<Swiper
					loop
					navigation
					slidesPerView={slidesPerView}
					spaceBetween={gap}
					onSwiper={setThumbsSwiper}
					watchSlidesProgress
					modules={modules}
					className={classes}
					style={{ marginTop: gap }}
				>
					{Children.map(thumbnails, (child) => (
						<SwiperSlide>{child}</SwiperSlide>
					))}
				</Swiper>
			)}
		</>
	);
});

export default Slider;
