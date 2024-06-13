import React, {
	Children,
	forwardRef,
	useState,
	useRef,
	useEffect,
} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectFade } from 'swiper';
import type { Swiper as SwiperType } from 'swiper/types';
import 'swiper/swiper.min.css';
import 'swiper/swiper-bundle.min.css';
import CarouselArrows from '../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import type { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from '../Slider/Slider.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type ListingMediaSliderProps = {
	children: React.ReactElement[];
} & SVComponent;

/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
const ListingMediaSlider = forwardRef<
	HTMLDivElement,
	ListingMediaSliderProps
>(function Slider(
	{ className = '', children }: ListingMediaSliderProps,
	forwardedRef,
) {
	const [activeIndex, setActiveIndex] = useState(0);
	const [activeSRIndex, setActiveSRIndex] = useState(1);
	const [activeSRAltTag, setActiveSRAltTag] = useState('');

	const swiperRef = useRef<SwiperType>();

	const classes = getClasses({
		classes: [
			'slider',
			'listing-media-slider',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const modules = [A11y, EffectFade];

	const handleCarouselButtonClick = (dir: string) => {
		if (dir === 'prev') {
			swiperRef.current?.slidePrev();
		} else if (dir === 'next') {
			swiperRef.current?.slideNext();
		}
	};

	useEffect(() => {
		setActiveSRIndex(activeIndex + 1);
		if (swiperRef.current?.slides[activeIndex]) {
			const activeAltTagEl =
				swiperRef.current.slides[activeIndex].querySelector(
					'[data-alt-tag',
				);
			const activeAltTag =
				activeAltTagEl?.getAttribute('data-alt-tag');
			setActiveSRAltTag(activeAltTag || '');
		}
	}, [activeIndex]);

	return (
		<ErrorBoundary name='Listing Media Slider'>
			<div
				ref={forwardedRef}
				className={classes}
			>
				<div
					className='sr-only'
					aria-live='assertive'
				>
					Slide {activeSRIndex} of {children.length}.{' '}
					{activeSRAltTag}
				</div>
				<div className={styles['slider-cont']}>
					<CarouselArrows
						onButtonClick={handleCarouselButtonClick}
						isPrevDisabled={activeIndex === 0}
						isNextDisabled={
							activeIndex === children.length - 1
						}
					/>
					<Swiper
						centeredSlides
						onBeforeInit={(swiper) => {
							swiperRef.current = swiper;
						}}
						onActiveIndexChange={(swiper) => {
							setActiveIndex(swiper.realIndex);
						}}
						loop={false}
						slidesPerView={1}
						modules={modules}
						effect='fade'
					>
						{Children.map(children, (child) => (
							<SwiperSlide>{child}</SwiperSlide>
						))}
					</Swiper>
					<ActiveSlideIndicator
						activeSlide={activeIndex}
						totalSlides={children.length}
						colorVariant='light'
						size='small'
					/>
				</div>
			</div>
		</ErrorBoundary>
	);
});

export default ListingMediaSlider;
