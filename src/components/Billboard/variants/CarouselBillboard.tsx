import React, { forwardRef, useState, useRef } from 'react';
import { Swiper, SwiperSlide, SwiperProps } from 'swiper/react';
import { A11y } from 'swiper';
import type { Swiper as SwiperType } from 'swiper/types';
import 'swiper/swiper.min.css';
import IconButton from '../../IconButton';
import { CarouselBillboardProps } from '../billboard-types';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, {
	BillboardSlide,
} from './BillboardLayoutTemplate';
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
					<div className={styles['arrow-buttons']}>
						<IconButton
							className={`${styles['arrow-button']} ${styles.prev}`}
							iconName='angle-left'
							iconAppearance='solid'
							label='previous slide'
							variant='primaryWhite'
							size='small'
							iconSize='md'
							data-nav-direction='prev'
							type='button'
							onClick={() =>
								swiperRef.current?.slidePrev()
							}
						/>
						<IconButton
							className={`${styles['arrow-button']} ${styles.next}`}
							iconName='angle-right'
							iconAppearance='solid'
							label='next slide'
							variant='primaryWhite'
							size='small'
							iconSize='md'
							data-nav-direction='next'
							type='button'
							onClick={() =>
								swiperRef.current?.slideNext()
							}
						/>
					</div>

					<div className={styles.dots}>
						{data.map((_, index) => (
							<button
								// the dots are static and will never change order
								// eslint-disable-next-line react/no-array-index-key
								key={`billboard-slider-dot-${index}`}
								className={`${styles.dot}${
									activeIndex === index
										? ` ${styles.active}`
										: ''
								}`}
								type='button'
								aria-label={`jump to slide ${
									index + 1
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
