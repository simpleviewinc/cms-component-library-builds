import React, {
	Suspense,
	useEffect,
	useState,
	useRef,
	ComponentProps,
} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { A11y } from 'swiper';
import type { Swiper as SwiperType } from 'swiper/types';
import 'swiper/swiper.min.css';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import CarouselArrows from '../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import CarouselPositionIndicator from '../Pagination/CarouselPositionIndicator';
import { CarouselComponentKey, CarouselComponentMap } from './types';
import carouselComponentMap from './carouselComponentMap';
import styles from './Carousel.module.css';
import loadStyles from './CarouselDynamicModulesImport';

export type CarouselProps<
	T extends CarouselComponentKey = CarouselComponentKey,
> = {
	/**
	 * The data array to render
	 */
	dataArray: ComponentProps<CarouselComponentMap[T]>[];
	/**
	 * The title for the heading area
	 */
	carouselTitle?: string;
	/**
	 * The view all button name for the heding area
	 */
	carouselButtonName?: string;
	/**
	 * The link props for the view all button
	 */
	carouselLink?: LinkProps;
	/**
	 * The end icon for the view all button
	 */
	carouselLinkEndIcon?: IconProps;
	/**
	 * The heading of the Carousel component
	 */
	carouselHeading?: HeadingType;
	/**
	 * The type of component to render
	 */
	componentType: T;
	/**
	 * Remove the default max width and inline padding
	 */
	fullwidth?: boolean;
	/**
	 * Fallback component to render while the slide component is loading. Defaults to a 224px high blank space.
	 */
	fallback?: React.ReactNode;
} & SVComponentWithRef;

const breakpointSettings: Record<
	CarouselComponentKey,
	{
		slidesPerView: [number, number, number];
		spaceBetween: [number, number, number];
	}
> = {
	card: {
		slidesPerView: [4, 2, 1],
		spaceBetween: [8, 8, 0],
	},
	cover: {
		slidesPerView: [3, 2, 1],
		spaceBetween: [8, 8, 0],
	},
	tidbit: {
		slidesPerView: [3, 2, 1],
		spaceBetween: [20, 20, 0],
	},
	tile: {
		slidesPerView: [4, 3, 3],
		spaceBetween: [8, 8, 4],
	},
	iconTile: {
		slidesPerView: [5, 4, 3],
		spaceBetween: [8, 8, 4],
	},
	postcard: {
		slidesPerView: [2, 1, 1],
		spaceBetween: [8, 8, 0],
	},
	imageTidbit: {
		slidesPerView: [2, 1, 1],
		spaceBetween: [20, 20, 0],
	},
	iconTidbit: {
		slidesPerView: [2, 1, 1],
		spaceBetween: [20, 20, 0],
	},
	dateTidbit: {
		slidesPerView: [2, 1, 1],
		spaceBetween: [20, 20, 0],
	},
};

/**
 * Takes an array of data and renders it as a Carousel of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
const Carousel = ({
	className = '',
	carouselTitle,
	carouselHeading = 2,
	carouselLink,
	carouselLinkEndIcon = {
		def: faChevronRight,
		iconSize: 'sm',
	},
	carouselButtonName: buttonLabel = 'View All',
	dataArray,
	componentType,
	fullwidth,
	fallback,
	ref,
	...args
}: CarouselProps) => {
	const { slidesPerView, spaceBetween } =
		breakpointSettings[componentType];

	const [additionalStyles, setAdditionalStyles] = useState<{
		[key: string]: string;
	} | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);

	const swiperRef = useRef<SwiperType | undefined>(undefined);
	const dotsRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const dotsEl = dotsRef?.current;

		if (!dotsEl || !swiperRef?.current) return () => {};

		function handleDotsClick(event: MouseEvent) {
			const target = event.target as HTMLElement;

			if (!target.closest('[data-slide-num]')) return;

			const value = Number(target.dataset.slideNum);

			swiperRef.current?.slideToLoop(value);
			setActiveIndex(value);
		}

		dotsEl.addEventListener('click', handleDotsClick);

		return () => {
			dotsEl.removeEventListener('click', handleDotsClick);
		};
	}, [dotsRef, swiperRef]);

	useEffect(() => {
		const fetchStyles = async () => {
			const module = await loadStyles(componentType);
			if (module) {
				setAdditionalStyles(module.default);
			}
		};
		fetchStyles();
	}, [componentType]);

	const Component = carouselComponentMap[
		componentType
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
	] as React.ComponentType<any>;

	const classNames = [
		'carousel',
		fullwidth ? 'full-width' : 'contained-width',
		componentType,
		`slide-count-${dataArray.length}`,
	];

	if (slidesPerView[0] === 1) classNames.push('dots-desktop');
	if (slidesPerView[1] === 1) classNames.push('dots-tablet');
	if (slidesPerView[2] === 1) classNames.push('dots-mobile');

	if (dataArray.length <= slidesPerView[0])
		classNames.push('no-swiping-desktop');
	if (dataArray.length <= slidesPerView[1])
		classNames.push('no-swiping-tablet');
	if (dataArray.length <= slidesPerView[2])
		classNames.push('no-swiping-mobile');

	const classes = getClasses({
		classes: [...classNames, ...className.trim().split(' ')],
		cssModules: additionalStyles
			? [styles, additionalStyles]
			: [styles],
	});

	if (
		typeof process !== 'undefined' &&
		process?.env?.NODE_ENV !== 'production'
	) {
		if (!Component) {
			// eslint-disable-next-line no-console
			console.warn(
				`The entered componentType is not matching a valid component.`,
			);
		}
		if (dataArray.length <= 0) {
			// eslint-disable-next-line no-console
			console.warn(
				`There should be at least one slide to render.`,
			);
		}
	}

	if (!Component || dataArray.length === 0) {
		return null;
	}

	const CarouselWrapperClasses = [
		styles['carousel-wrapper'],
		additionalStyles?.['carousel-wrapper'],
		styles['container-wrapper'],
	];

	function handleArrowClick(dir: string) {
		if (dir === 'prev') {
			swiperRef.current?.slidePrev();
		}
		if (dir === 'next') {
			swiperRef.current?.slideNext();
		}
	}

	return (
		<ErrorBoundary name={`Carousel ${componentType}`}>
			<div
				ref={ref}
				className={classes}
				{...args}
			>
				<CollectionHeader
					title={carouselTitle}
					heading={carouselHeading}
					link={carouselLink}
					linkEndIcon={carouselLinkEndIcon}
					buttonName={buttonLabel}
					separator={componentType === 'tidbit'}
				/>
				<div className={CarouselWrapperClasses.join(' ')}>
					<div className={styles['slides-wrapper']}>
						<CarouselArrows
							className={styles['arrow-buttons']}
							onButtonClick={handleArrowClick}
							size='small'
							variant='outline'
						/>
						<Swiper
							onBeforeInit={(swiper) => {
								swiperRef.current = swiper;
							}}
							onActiveIndexChange={(swiper) => {
								setActiveIndex(swiper.realIndex);
							}}
							allowTouchMove={
								dataArray.length > slidesPerView[2]
							}
							loop
							modules={[A11y]}
							spaceBetween={spaceBetween[2]}
							slidesPerView={slidesPerView[2]}
							slidesPerGroup={slidesPerView[2]}
							breakpoints={{
								600: {
									allowTouchMove:
										dataArray.length >
										slidesPerView[1],
									slidesPerView: slidesPerView[1],
									slidesPerGroup: slidesPerView[1],
									spaceBetween: spaceBetween[1],
								},
								1000: {
									allowTouchMove:
										dataArray.length >
										slidesPerView[0],
									slidesPerView: slidesPerView[0],
									slidesPerGroup: slidesPerView[0],
									spaceBetween: spaceBetween[0],
								},
							}}
						>
							{dataArray.map((datum, index) => (
								<SwiperSlide
									key={
										'id' in datum ? datum.id : index
									}
									className={styles['container-root']}
								>
									<Suspense
										fallback={
											fallback || (
												<div
													className={
														styles[
															'suspense-fallback'
														]
													}
												/>
											)
										}
									>
										{React.createElement(
											Component,
											{
												className:
													styles[
														'component-container'
													],
												...datum,
												...args,
											},
										)}
									</Suspense>
								</SwiperSlide>
							))}
						</Swiper>
					</div>
					<CarouselPositionIndicator
						className={`${styles['position-indicator']} ${styles.desktop}`}
						totalPages={Math.ceil(
							dataArray.length / slidesPerView[0],
						)}
						page={Math.min(
							Math.ceil(
								activeIndex / slidesPerView[0] + 1,
							),
							Math.ceil(
								dataArray.length / slidesPerView[0],
							),
						)}
					/>
					<CarouselPositionIndicator
						className={`${styles['position-indicator']} ${styles.tablet}`}
						totalPages={Math.ceil(
							dataArray.length / slidesPerView[1],
						)}
						page={Math.min(
							Math.ceil(
								activeIndex / slidesPerView[1] + 1,
							),
							Math.ceil(
								dataArray.length / slidesPerView[1],
							),
						)}
					/>
					<CarouselPositionIndicator
						className={`${styles['position-indicator']} ${styles.mobile}`}
						totalPages={Math.ceil(
							dataArray.length / slidesPerView[2],
						)}
						page={Math.min(
							Math.ceil(
								activeIndex / slidesPerView[2] + 1,
							),
							Math.ceil(
								dataArray.length / slidesPerView[2],
							),
						)}
					/>
					<ActiveSlideIndicator
						ref={dotsRef}
						className={styles.dots}
						totalSlides={dataArray.length}
						activeSlide={activeIndex}
						setActiveSlide={setActiveIndex}
						colorVariant='dark'
						size='large'
					/>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default Carousel;
