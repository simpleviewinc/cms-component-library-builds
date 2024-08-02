import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Thumbs } from 'swiper';
import type { Swiper as SwiperType, SwiperOptions } from 'swiper/types';
import 'swiper/swiper.min.css';

import { getClasses } from '../../lib/componentLib';
import { AssetType } from '../../types/data-types';
import { SVComponentWithChildren } from '../../types/shared';
import Image from '../Image';
import LightboxVideo from '../LightboxVideo';
import IconButton from '../IconButton';
import { Text } from '../Text';
import styles from './LightboxSlider.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LightboxSliderItemType = {
	_id: string;
	source: string;
	type: AssetType['type'];
	defaultImage: string;
	caption?: string;
};

export type LightboxSliderProps = {
	/**
	 * The number of slides to show at a time, or an object of breakpoints and the number of slides to show at that breakpoint, (e.g. `{ default: 1, breakpoints: [{ 640: { slidesPerView: 2 }}]}`). Use a number with a decimal to show a fraction of a slide (e.g. `3.333`).
	 */
	slidesPerView?:
		| number
		| {
				default?: number;
				breakpoints: SwiperOptions['breakpoints'];
		  };
	/**
	 * Will center the active slide if `true`.
	 */
	centeredSlides?: boolean;
	/**
	 * The number of pixels between slides.
	 */
	spaceBetween?: number;
	/**
	 * Whether to show the pagination dots.
	 */
	showDots?: boolean;
	/**
	 * Thumbnails to show below the slider.
	 */
	thumbnails?: React.ReactElement[];
	/**
	 * If using thumbnails the number of slides to show at a time, or an object of breakpoints and the number of slides to show at that breakpoint, (e.g. `{ default: 1, breakpoints: [{ 640: { slidesPerView: 2 }}]}`). Use a number with a decimal to show a fraction of a slide (e.g. `3.333`).
	 */
	thumbnailSlidesPerView?:
		| number
		| {
				default?: number;
				breakpoints?: SwiperOptions['breakpoints'];
		  };
	/**
	 * The status of the Lightbox popup.
	 */
	isOpen: boolean | boolean[];
	/**
	 * The items to render in the slider.
	 */
	items: LightboxSliderItemType[];
} & SVComponentWithChildren;

const LightboxSlider = forwardRef<HTMLDivElement, LightboxSliderProps>(
	function LightboxSlider(
		{
			slidesPerView = 1,
			thumbnailSlidesPerView = 3,
			centeredSlides = false,
			showDots = false,
			spaceBetween = 12,
			className = '',
			thumbnails,
			items,
			isOpen,
		}: LightboxSliderProps,
		forwardedRef,
	) {
		const [thumbsSwiper, setThumbsSwiper] = useState<
			SwiperType | undefined
		>(undefined);
		const [activeIndex, setActiveIndex] = useState(0);
		const [isPlaying, setIsPlaying] = useState(false);
		const [resetVideo, setResetVideo] = useState(false);

		const swiperRef = useRef<SwiperType>();
		const swiperThumbnailRef = useRef<SwiperType>();

		const classes = getClasses({
			classes: [
				'lightbox-slider',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const modules = [A11y];
		if (thumbnails) {
			modules.push(Thumbs);
		}

		let slidesToShow = 1;
		let breakpoints: SwiperOptions['breakpoints'] | undefined;

		if (typeof slidesPerView === 'object') {
			slidesToShow = slidesPerView.default || 1;
			breakpoints = slidesPerView.breakpoints;
		}

		let thumbnailSlidesToShow = 3;
		let thumbnailBreakpoints:
			| SwiperOptions['breakpoints']
			| undefined;

		if (typeof thumbnailSlidesPerView === 'object') {
			thumbnailSlidesToShow = thumbnailSlidesPerView.default || 3;
			thumbnailBreakpoints = thumbnailSlidesPerView.breakpoints;
		}

		useEffect(() => {
			// -> swiperRef.current.realIndex inits to 1, which is a bug
			//    https://github.com/leecade/react-native-swiper/issues/527
			// -> this forces index to 0 only on component mount, which is correct behavior
			setActiveIndex(0);
			setResetVideo(false);
		}, []);

		useEffect(() => {
			if (!isOpen) {
				swiperRef?.current?.slideTo(1);
				swiperThumbnailRef?.current?.slideTo(1);
			}
		}, [isOpen, swiperRef, swiperThumbnailRef]);

		useEffect(() => {
			setIsPlaying(false);
		}, [activeIndex]);

		useEffect(() => {
			if (!isOpen) {
				setResetVideo(true);
			}
		}, [isOpen]);

		function handleUpdateReset(bool: boolean) {
			setResetVideo(bool);
		}

		function checkIfPlaying(id: string) {
			const sliderElements = swiperRef.current?.wrapperEl
				.children as HTMLCollectionOf<HTMLDivElement>;
			let activeElement: HTMLDivElement | undefined;

			for (let i = 0; i < sliderElements?.length; i++) {
				const el = sliderElements[i];
				if (
					el.classList.contains('swiper-slide-active') &&
					!el.classList.contains('swiper-slide-duplicate')
				) {
					activeElement = el;
					break;
				}
			}

			if (
				isOpen &&
				activeElement &&
				id === activeElement.dataset.key
			) {
				return isPlaying;
			}
			return false;
		}

		function resolveSliderItemComponent(
			item: LightboxSliderItemType,
		) {
			switch (item.type) {
				case 'image':
					return (
						<SwiperSlide key={item._id}>
							<Image
								id={item._id}
								defaultSource={{
									imageUrl: item.source,
								}}
							/>
							<Text variant='lightBoxCaption'>
								{item.caption}
							</Text>
						</SwiperSlide>
					);
				case 'video':
					return (
						<SwiperSlide
							key={item._id}
							data-key={item._id}
						>
							<LightboxVideo
								key={item._id}
								source={item.source}
								caption={item.caption}
								isPlaying={checkIfPlaying(item._id)}
								onPlay={() => setIsPlaying(true)}
								onPause={() => setIsPlaying(false)}
								reset={resetVideo}
								handleReset={(bool) =>
									handleUpdateReset(bool)
								}
								isOpen={isOpen}
							/>
						</SwiperSlide>
					);
				default:
					return (
						<div key={item._id}>
							{/** No type found for item */}
						</div>
					);
			}
		}
		function resolveSliderThumbnailComponent(
			item: LightboxSliderItemType,
		) {
			switch (item.type) {
				case 'image':
					return (
						<SwiperSlide key={item._id}>
							<Image
								id={item._id}
								defaultSource={{
									imageUrl: item.source,
								}}
							/>
						</SwiperSlide>
					);
				case 'video':
					return (
						<SwiperSlide
							className={styles['video-cont']}
							key={item._id}
						>
							<Image
								id={item._id}
								defaultSource={{
									imageUrl: item.defaultImage,
								}}
							/>
							<IconButton
								className={styles['play-button-icon']}
								iconName='play'
								label='play video'
								iconAppearance='solid'
							/>
						</SwiperSlide>
					);
				default:
					return (
						<div key={item._id}>
							{/** No type found for item */}
						</div>
					);
			}
		}

		return (
			<ErrorBoundary name='Lightbox Slider'>
				<div
					ref={forwardedRef}
					className={classes}
				>
					<div className={styles['slider-cont']}>
						<Swiper
							centeredSlides={
								thumbnails?.length
									? true
									: centeredSlides
							}
							onBeforeInit={(swiper) => {
								swiperRef.current = swiper;
							}}
							onActiveIndexChange={(swiper) => {
								setActiveIndex(swiper.realIndex);
							}}
							onSlideChange={() => {
								setResetVideo(true);
							}}
							loop
							slidesPerView={
								thumbnails?.length ? 1 : slidesToShow
							}
							spaceBetween={spaceBetween}
							breakpoints={
								thumbnails?.length
									? undefined
									: breakpoints
							}
							thumbs={
								thumbnails?.length &&
								!thumbsSwiper?.destroyed
									? { swiper: thumbsSwiper }
									: undefined
							}
							modules={modules}
						>
							{items.map((item) => {
								return resolveSliderItemComponent(item);
							})}
						</Swiper>
						<div className={styles['lightbox-button-cont']}>
							<button
								data-nav-direction='prev'
								aria-label='Previous Slide'
								type='button'
								className={styles['nav-button']}
								onClick={() =>
									swiperRef.current?.slidePrev()
								}
							>
								<i
									aria-hidden='true'
									className={
										styles['nav-button-icon']
									}
								>
									prev
								</i>
							</button>
							{swiperRef && (
								<Text
									className={
										styles['lightbox-button-text']
									}
								>
									{`${activeIndex + 1} of ${
										items.length
									}`}
								</Text>
							)}
							<button
								data-nav-direction='next'
								aria-label='Next Slide'
								type='button'
								className={styles['nav-button']}
								onClick={() =>
									swiperRef.current?.slideNext()
								}
							>
								<i
									aria-hidden='true'
									className={
										styles['nav-button-icon']
									}
								>
									next
								</i>
							</button>
						</div>
						{showDots && (
							<div
								style={{
									margin: `${spaceBetween}px 0`,
								}}
								className={styles['dots-cont']}
							>
								{items.map((_, index) => (
									<button
										aria-label={`Jump to slide ${
											index + 1
										}`}
										// the dots are static and will never change order
										// eslint-disable-next-line react/no-array-index-key
										key={index}
										type='button'
										className={`${styles.dot} ${
											activeIndex === index
												? styles.active
												: ''
										}`}
										onClick={() => {
											swiperRef?.current?.slideTo(
												index + 1,
											);
											setActiveIndex(index);
										}}
									/>
								))}
							</div>
						)}
					</div>
					{thumbnails?.length && thumbnails.length > 0 && (
						<div
							className={styles['thumbnail-slider-cont']}
							data-testid='thumbnail'
						>
							{thumbnailSlidesToShow < items.length && (
								<button
									data-nav-direction='prev'
									aria-label='Previous Slide'
									type='button'
									className={styles['nav-button']}
									onClick={() =>
										swiperThumbnailRef.current?.slidePrev()
									}
								>
									<i
										aria-hidden='true'
										className={
											styles['nav-button-icon']
										}
									>
										prev
									</i>
								</button>
							)}
							<Swiper
								centeredSlides={centeredSlides}
								onBeforeInit={(swiper) => {
									swiperThumbnailRef.current = swiper;
								}}
								initialSlide={0}
								loop={
									thumbnailSlidesToShow <
										items.length && true
								}
								allowTouchMove={false}
								breakpoints={thumbnailBreakpoints}
								slidesPerView={thumbnailSlidesToShow}
								spaceBetween={spaceBetween}
								onSwiper={setThumbsSwiper}
								watchSlidesProgress
								modules={modules}
								style={{ marginTop: spaceBetween }}
							>
								{items.map((item) => {
									return resolveSliderThumbnailComponent(
										item,
									);
								})}
							</Swiper>
							{thumbnailSlidesToShow < items.length && (
								<button
									data-nav-direction='next'
									aria-label='Next Slide'
									type='button'
									className={styles['nav-button']}
									onClick={() =>
										swiperThumbnailRef.current?.slideNext()
									}
								>
									<i
										aria-hidden='true'
										className={
											styles['nav-button-icon']
										}
									>
										next
									</i>
								</button>
							)}
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LightboxSlider;
