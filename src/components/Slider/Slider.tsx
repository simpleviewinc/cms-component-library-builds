import React, {
	Children,
	forwardRef,
	useState,
	useRef,
	useEffect,
} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Thumbs } from 'swiper';
import type { Swiper as SwiperType, SwiperOptions } from 'swiper/types';

import './Slider.reset.css';
import { Text } from '../Text';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Slider.module.css';
import lightboxSliderStyles from '../LightboxSlider/LightboxSlider.module.css';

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
	 * Indicates if usage is within LightboxSlider
	 */
	isLightbox?: boolean;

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
		isLightbox
	}: SliderProps,
	forwardedRef,
) {
	const [thumbsSwiper, setThumbsSwiper] = useState<
		SwiperType | undefined
	>(undefined);

	const [activeIndex, setActiveIndex] = useState(0);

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

	let slidesToShow = 1;
	let breakpoints: SwiperOptions['breakpoints'] | undefined;

	if (typeof slidesPerView === 'object') {
		slidesToShow = slidesPerView.default || 1;
		breakpoints = slidesPerView.breakpoints;
	}

	useEffect(() => {
		// -> swiperRef.current.realIndex inits to 1, which is a bug
		// -> potentially related issue below, even though it's for
		//    react-native-swiper, since we're using loop
		//    https://github.com/leecade/react-native-swiper/issues/527
		// -> this forces index to 0 only on component mount, which is correct behavior
		setActiveIndex(0);
	}, []);

	function resolveButton(dir: 'prev' | 'next') {
		return (
			<button
				data-nav-direction={dir}
				aria-label={
					dir === 'prev' ? 'Previous Slide' : 'Next Slide'
				}
				className={
					isLightbox
						? lightboxSliderStyles['nav-button']
						: styles['nav-button']
				}
				onClick={() => {
					if (dir === 'prev') {
						swiperRef.current?.slidePrev();
					} else if (dir === 'next') {
						swiperRef.current?.slideNext();
					}
				}}
			>
				<i
					aria-hidden='true'
					className={
						isLightbox
							? lightboxSliderStyles['nav-button-icon']
							: styles['nav-button-icon']
					}
				>
					{dir}
				</i>
			</button>
		);
	}

	return (
		<div
			ref={forwardedRef}
			className={classes}
		>
			<div className={styles['slider-cont']}>
				{!isLightbox && resolveButton('prev')}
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
				{!isLightbox && resolveButton('next')}
				{isLightbox && (
					<div
						className={
							lightboxSliderStyles['lightbox-button-cont']
						}
					>
						{resolveButton('prev')}
						{swiperRef && swiperRef.current && (
							<Text
								className={
									lightboxSliderStyles[
										'lightbox-button-text'
									]
								}
							>{`${activeIndex + 1} of ${
								children.length
							}`}</Text>
						)}
						{resolveButton('next')}
					</div>
				)}
				{showDots && (
					<div
						style={{ margin: `${spaceBetween}px 0` }}
						className={styles['dots-cont']}
					>
						{children.map((_, index) => (
							<button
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
			</div>
			{thumbnails?.length && (
				<div className={styles['slider-cont']}>
					{!isLightbox && resolveButton('prev')}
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
					{!isLightbox && resolveButton('next')}
				</div>
			)}
		</div>
	);
});

export default Slider;