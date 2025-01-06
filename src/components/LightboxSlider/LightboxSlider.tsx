import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper';
import type { Swiper as SwiperType, SwiperOptions } from 'swiper/types';
import 'swiper/swiper.min.css';

import { getClasses } from '../../lib/componentLib';
import { AssetType } from '../../types/data-types';
import { SVComponentWithChildren } from '../../types/shared';
import LightboxVideo from '../LightboxVideo';
import LightboxImage from '../LightboxMedia/LightboxImage';
import { Text } from '../Text';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import CarouselArrows, {
	CarouselArrowsProps,
} from '../Pagination/CarouselArrows';
import styles from './LightboxSlider.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LightboxSliderItemType = {
	_id: string;
	source: string;
	type: AssetType['type'];
	defaultImage: string;
	caption?: string;
	credit?: string;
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
	 * The status of the Lightbox popup.
	 */
	isOpen: boolean | boolean[];
	/**
	 * The items to render in the slider.
	 */
	items: LightboxSliderItemType[];
} & Omit<CarouselArrowsProps, 'onButtonClick'> &
	SVComponentWithChildren;

/**
 * The Lightbox Slider is used for displaying a slider in the lightbox suite and is used in the Lightbox Media component.
 */

const LightboxSlider = forwardRef<HTMLDivElement, LightboxSliderProps>(
	function LightboxSlider(
		{
			slidesPerView = 1,
			centeredSlides = false,
			showDots = false,
			spaceBetween = 12,
			className = '',
			items,
			isOpen,
			size: carouselArrowSize = 'large',
			variant: carouselArrowVariant = 'transparent',
			prevIcon: carouselArrowPrevIcon,
			nextIcon: carouselArrowNextIcon,
			isPrevDisabled: carouselArrowIsPrevDisabled,
			isNextDisabled: carouselArrowIsNextDisabled,
		}: LightboxSliderProps,
		forwardedRef,
	) {
		const [initialized, setInitialized] = useState(false);
		const [activeIndex, setActiveIndex] = useState(0);
		const [isPlaying, setIsPlaying] = useState(false);
		const [resetVideo, setResetVideo] = useState(false);

		const swiperRef = useRef<SwiperType>();
		const swiperThumbnailRef = useRef<SwiperType>();

		const classes = getClasses({
			classes: [
				'lightbox-slider',
				...className.trim().split(' '),
				initialized ? 'initialized' : '',
			],
			cssModules: [styles],
		});

		const modules = [A11y];

		let slidesToShow = 1;
		let breakpoints: SwiperOptions['breakpoints'] | undefined;

		if (typeof slidesPerView === 'object') {
			slidesToShow = slidesPerView.default || 1;
			breakpoints = slidesPerView.breakpoints;
		}

		useEffect(() => {
			// -> swiperRef.current.realIndex inits to 1, which is a bug
			//    https://github.com/leecade/react-native-swiper/issues/527
			// -> this forces index to 0 only on component mount, which is correct behavior
			setActiveIndex(0);
			setResetVideo(false);
			setInitialized(true);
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
							<LightboxImage
								key={item._id}
								id={item._id}
								defaultSource={{
									imageUrl:
										item.defaultImage ||
										item.source,
								}}
								caption={item.caption}
								credit={item.credit}
							/>
						</SwiperSlide>
					);
				case 'video':
					return (
						<SwiperSlide
							key={item._id}
							data-key={item._id}
						>
							{({ isActive }) => (
								<LightboxVideo
									key={item._id}
									className={isActive ? 'active' : ''}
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
									aria-hidden={!isActive}
								/>
							)}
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

		const handleCarouselButtonClick = (dir: string) => {
			if (dir === 'prev') {
				swiperRef.current?.slidePrev();
			} else if (dir === 'next') {
				swiperRef.current?.slideNext();
			}
		};

		return (
			<ErrorBoundary name='Lightbox Slider'>
				<div
					ref={forwardedRef}
					className={classes}
				>
					<div className={styles['grid-wrapper']}>
						<CarouselArrows
							className={styles['navigation-buttons']}
							size={carouselArrowSize}
							variant={carouselArrowVariant}
							prevIcon={carouselArrowPrevIcon}
							nextIcon={carouselArrowNextIcon}
							isPrevDisabled={carouselArrowIsPrevDisabled}
							isNextDisabled={carouselArrowIsNextDisabled}
							onButtonClick={handleCarouselButtonClick}
						/>
						<div className={styles['slider-cont']}>
							<Swiper
								className={styles.slider}
								centeredSlides={centeredSlides}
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
								slidesPerView={slidesToShow}
								spaceBetween={spaceBetween}
								breakpoints={breakpoints}
								modules={modules}
							>
								{items.map((item) => {
									return resolveSliderItemComponent(
										item,
									);
								})}
							</Swiper>
						</div>
						{swiperRef && (
							<Text
								className={
									styles['lightbox-slide-count']
								}
							>
								{`${activeIndex + 1} of ${
									items.length
								}`}
							</Text>
						)}
						{showDots && (
							<ActiveSlideIndicator
								className={styles['indicator-dots']}
								activeSlide={activeIndex}
								totalSlides={items.length}
								colorVariant='light'
								size='large'
								handleIndicatorClick={(e) => {
									const targetEl =
										e.target as HTMLElement;
									swiperRef?.current?.slideTo(
										Number(
											targetEl.dataset?.slideNum,
										) + 1,
									);
									setActiveIndex(
										Number(
											targetEl.dataset?.slideNum,
										),
									);
								}}
							/>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default LightboxSlider;
