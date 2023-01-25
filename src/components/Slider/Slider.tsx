import React, { Children, forwardRef, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Thumbs } from 'swiper';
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

const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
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

	const swiperRef = useRef<SwiperType>();
	const swiperThumbnailRef = useRef<SwiperType>();

	const classes = getClasses({
		classes: ['slider', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const modules = [];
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
		<div
			ref={ref}
			className={classes}
		>
			<div className={styles['slider-cont']}>
				<button
					data-nav-direction='prev'
					aria-label='Previous Slide'
					className={styles['nav-button']}
					onClick={() => swiperRef.current?.slidePrev()}
				>
					<i
						aria-hidden='true'
						className={styles['nav-button-icon']}
					>
						prev
					</i>
				</button>
				<Swiper
					onBeforeInit={(swiper) => {
						swiperRef.current = swiper;
					}}
					loop
					slidesPerView={
						thumbnails?.length ? 1 : slidesPerView
					}
					spaceBetween={gap}
					pagination={showDots ? pagination : undefined}
					thumbs={
						thumbnails?.length && !thumbsSwiper?.destroyed
							? { swiper: thumbsSwiper }
							: undefined
					}
					modules={modules}
				>
					{Children.map(children, (child) => (
						<SwiperSlide>{child}</SwiperSlide>
					))}
				</Swiper>
				<button
					data-nav-direction='next'
					aria-label='Next Slide'
					className={styles['nav-button']}
					onClick={() => swiperRef.current?.slideNext()}
				>
					<i
						aria-hidden='true'
						className={styles['nav-button-icon']}
					>
						next
					</i>
				</button>
			</div>
			{thumbnails?.length && (
				<div className={styles['slider-cont']}>
					<button
						data-nav-direction='prev'
						aria-label='Previous Slide'
						className={styles['nav-button']}
						onClick={() =>
							swiperThumbnailRef.current?.slidePrev()
						}
					>
						<i
							aria-hidden='true'
							className={styles['nav-button-icon']}
						>
							prev
						</i>
					</button>
					<Swiper
						onBeforeInit={(swiper) => {
							swiperThumbnailRef.current = swiper;
						}}
						loop
						slidesPerView={slidesPerView}
						spaceBetween={gap}
						onSwiper={setThumbsSwiper}
						watchSlidesProgress
						modules={modules}
						style={{ marginTop: gap }}
					>
						{Children.map(thumbnails, (child) => (
							<SwiperSlide>{child}</SwiperSlide>
						))}
					</Swiper>
					<button
						data-nav-direction='next'
						aria-label='Next Slide'
						className={styles['nav-button']}
						onClick={() =>
							swiperThumbnailRef.current?.slideNext()
						}
					>
						<i
							aria-hidden='true'
							className={styles['nav-button-icon']}
						>
							next
						</i>
					</button>
				</div>
			)}
		</div>
	);
});

export default Slider;
