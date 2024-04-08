import React, {
	Children,
	forwardRef,
	useState,
	useRef,
	useEffect,
} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Thumbs, EffectFade } from 'swiper';
import type { Swiper as SwiperType, SwiperOptions } from 'swiper/types';
import 'swiper/swiper.min.css';
import 'swiper/swiper-bundle.min.css';
import CarouselArrows from '../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Slider.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type SliderProps = {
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
	 * Use the `Carousel Pagination Arrows` and `Slide Indicator` components.
	 */
	useCarouselPagination?: boolean;

	children: React.ReactElement[];
} & SVComponent;

/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
const Slider = forwardRef<HTMLDivElement, SliderProps>(function Slider(
	{
		slidesPerView = 1,
		centeredSlides = false,
		showDots = false,
		spaceBetween = 12,
		className = '',
		children,
		thumbnails,
		useCarouselPagination,
	}: SliderProps,
	forwardedRef,
) {
	const [thumbsSwiper, setThumbsSwiper] = useState<
		SwiperType | undefined
	>(undefined);

	const [activeIndex, setActiveIndex] = useState(0);
	const [activeSRIndex, setActiveSRIndex] = useState(1);

	const swiperRef = useRef<SwiperType>();
	const swiperThumbnailRef = useRef<SwiperType>();

	const classes = getClasses({
		classes: ['slider', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const modules = [A11y];
	if (thumbnails) {
		modules.push(Thumbs);
	}
	if (useCarouselPagination) {
		modules.push(EffectFade);
	}

	let slidesToShow = 1;
	let breakpoints: SwiperOptions['breakpoints'] | undefined;

	if (typeof slidesPerView === 'object') {
		slidesToShow = slidesPerView.default || 1;
		breakpoints = slidesPerView.breakpoints;
	}

	const handleCarouselButtonClick = (dir: string) => {
		if (dir === 'prev') {
			swiperRef.current?.slidePrev();
		} else if (dir === 'next') {
			swiperRef.current?.slideNext();
		}
	};

	useEffect(() => {
		setActiveSRIndex(activeIndex + 1);
	}, [activeIndex]);

	return (
		<ErrorBoundary name='Slider'>
			<div
				ref={forwardedRef}
				className={classes}
			>
				<div
					className='sr-only'
					aria-live='assertive'
				>
					Slide {activeSRIndex} of {children.length}
				</div>
				<div className={styles['slider-cont']}>
					{!useCarouselPagination ? (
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
								className={styles['nav-button-icon']}
							>
								prev
							</i>
						</button>
					) : (
						<CarouselArrows
							onButtonClick={handleCarouselButtonClick}
							isPrevDisabled={activeIndex === 0}
							isNextDisabled={
								activeIndex === children.length - 1
							}
						/>
					)}
					<Swiper
						centeredSlides={
							thumbnails?.length ? false : centeredSlides
						}
						onBeforeInit={(swiper) => {
							swiperRef.current = swiper;
						}}
						onActiveIndexChange={(swiper) => {
							setActiveIndex(swiper.realIndex);
						}}
						loop
						slidesPerView={
							thumbnails?.length ? 1 : slidesToShow
						}
						spaceBetween={spaceBetween}
						breakpoints={
							thumbnails?.length ? undefined : breakpoints
						}
						thumbs={
							thumbnails?.length &&
							!thumbsSwiper?.destroyed
								? { swiper: thumbsSwiper }
								: undefined
						}
						modules={modules}
						effect={
							useCarouselPagination ? 'fade' : 'slide'
						}
					>
						{Children.map(children, (child) => (
							<SwiperSlide>{child}</SwiperSlide>
						))}
					</Swiper>
					{!useCarouselPagination && (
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
								className={styles['nav-button-icon']}
							>
								next
							</i>
						</button>
					)}
					{showDots && !useCarouselPagination && (
						<div
							style={{ margin: `${spaceBetween}px 0` }}
							className={styles['dots-cont']}
						>
							{children.map((_, index) => (
								<button
									type='button'
									aria-label={`Jump to slide ${
										index + 1
									}`}
									// the dots are static and will never change order
									// eslint-disable-next-line react/no-array-index-key
									key={index}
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
					{showDots && useCarouselPagination && (
						<ActiveSlideIndicator
							activeSlide={activeIndex}
							totalSlides={children.length}
						/>
					)}
				</div>
				{thumbnails?.length && (
					<div className={styles['slider-cont']}>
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
								className={styles['nav-button-icon']}
							>
								prev
							</i>
						</button>
						<Swiper
							centeredSlides={centeredSlides}
							onBeforeInit={(swiper) => {
								swiperThumbnailRef.current = swiper;
							}}
							loop
							allowTouchMove={false}
							breakpoints={breakpoints}
							slidesPerView={slidesToShow}
							spaceBetween={spaceBetween}
							onSwiper={setThumbsSwiper}
							watchSlidesProgress
							modules={modules}
							style={{ marginTop: spaceBetween }}
						>
							{Children.map(thumbnails, (child) => (
								<SwiperSlide>{child}</SwiperSlide>
							))}
						</Swiper>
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
								className={styles['nav-button-icon']}
							>
								next
							</i>
						</button>
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default Slider;
