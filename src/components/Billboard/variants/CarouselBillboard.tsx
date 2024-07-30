import React, { forwardRef, useState, useRef } from 'react';
import { Swiper, SwiperSlide, SwiperProps } from 'swiper/react';
import { A11y } from 'swiper';
import type { Swiper as SwiperType } from 'swiper/types';
import 'swiper/swiper.min.css';
import { CarouselBillboardProps } from '../billboard-types';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
import CarouselArrows from '../../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../../Pagination/ActiveSlideIndicator';
import styles from '../Billboard.module.css';

const CarouselBillboard = forwardRef<
	HTMLElement,
	CarouselBillboardProps
>(function CarouselBillboard(
	{
		data,
		heading = 2,
		hidePhotoCreditIcon = false,
		hideButtonLink = false,
		buttonText = 'Learn More',
		hideSubtitle = false,
		className = '',
		...otherProps
	},
	ref,
) {
	const [activeIndex, setActiveIndex] = useState(0);
	const swiperRef = useRef<SwiperType>();
	const classes = getClasses({
		classes: ['billboard-carousel', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const sliderSettings: SwiperProps = {
		centeredSlides: false,
		onBeforeInit: (swiper) => {
			swiperRef.current = swiper;
		},
		onActiveIndexChange: (swiper) => {
			setActiveIndex(swiper.realIndex);
		},
		loop: true,
		slidesPerView: 1,
		spaceBetween: 0,
		modules: [A11y],
		className: styles['billboard-slider'],
	};

	function handleArrowClick(dir: string) {
		if (dir === 'prev') swiperRef.current?.slidePrev();
		if (dir === 'next') swiperRef.current?.slideNext();
	}

	return (
		<BillboardLayoutTemplate
			ref={ref}
			className={classes}
			isCarousel
			{...otherProps}
		>
			<div
				className='sr-only'
				aria-live='assertive'
			>
				Slide {activeIndex + 1} of {data.length}:{' '}
				{data[activeIndex].asset?.altText ||
					data[activeIndex].title}
			</div>
			{data.length > 1 && (
				<>
					<CarouselArrows
						className={styles['arrow-buttons']}
						onButtonClick={handleArrowClick}
					/>

					<ActiveSlideIndicator
						className={styles.dots}
						totalSlides={data.length}
						activeSlide={activeIndex}
						setActiveSlide={setActiveIndex}
					/>
				</>
			)}

			<Swiper {...sliderSettings}>
				{data.map((item, index) => {
					return (
						<SwiperSlide key={item._id}>
							<BillboardSlide
								data={item}
								heading={index === 0 ? heading : 2}
								photoCredit={item.credit}
								hidePhotoCreditIcon={
									hidePhotoCreditIcon
								}
								hideButtonLink={hideButtonLink}
								buttonText={buttonText}
								hideSubtitle={hideSubtitle}
								variant='carousel'
							/>
						</SwiperSlide>
					);
				})}
			</Swiper>
		</BillboardLayoutTemplate>
	);
});

export default CarouselBillboard;
