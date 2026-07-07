import React, { Suspense, useEffect, useState, useRef, } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import { A11y } from 'swiper';
import 'swiper/swiper.min.css';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import CarouselArrows from '../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import CarouselPositionIndicator from '../Pagination/CarouselPositionIndicator';
import carouselComponentMap from './carouselComponentMap';
import styles from './Carousel.module.css';
import loadStyles from './CarouselDynamicModulesImport';
const breakpointSettings = {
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
const Carousel = ({ className = '', carouselTitle, carouselHeading = 2, carouselLink, carouselLinkEndIcon = {
    def: faChevronRight,
    iconSize: 'sm',
}, carouselButtonName: buttonLabel = 'View All', dataArray, componentType, fullwidth, fallback, ref, ...args }) => {
    var _a;
    const { slidesPerView, spaceBetween } = breakpointSettings[componentType];
    const [additionalStyles, setAdditionalStyles] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(undefined);
    const dotsRef = useRef(null);
    useEffect(() => {
        const dotsEl = dotsRef === null || dotsRef === void 0 ? void 0 : dotsRef.current;
        if (!dotsEl || !(swiperRef === null || swiperRef === void 0 ? void 0 : swiperRef.current))
            return () => { };
        function handleDotsClick(event) {
            var _a;
            const target = event.target;
            if (!target.closest('[data-slide-num]'))
                return;
            const value = Number(target.dataset.slideNum);
            (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slideToLoop(value);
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
    const Component = carouselComponentMap[componentType
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ];
    const classNames = [
        'carousel',
        fullwidth ? 'full-width' : 'contained-width',
        componentType,
        `slide-count-${dataArray.length}`,
    ];
    if (slidesPerView[0] === 1)
        classNames.push('dots-desktop');
    if (slidesPerView[1] === 1)
        classNames.push('dots-tablet');
    if (slidesPerView[2] === 1)
        classNames.push('dots-mobile');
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
    if (typeof process !== 'undefined' &&
        ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
        if (!Component) {
            // eslint-disable-next-line no-console
            console.warn(`The entered componentType is not matching a valid component.`);
        }
        if (dataArray.length <= 0) {
            // eslint-disable-next-line no-console
            console.warn(`There should be at least one slide to render.`);
        }
    }
    if (!Component || dataArray.length === 0) {
        return null;
    }
    const CarouselWrapperClasses = [
        styles['carousel-wrapper'],
        additionalStyles === null || additionalStyles === void 0 ? void 0 : additionalStyles['carousel-wrapper'],
        styles['container-wrapper'],
    ];
    function handleArrowClick(dir) {
        var _a, _b;
        if (dir === 'prev') {
            (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev();
        }
        if (dir === 'next') {
            (_b = swiperRef.current) === null || _b === void 0 ? void 0 : _b.slideNext();
        }
    }
    return (React.createElement(ErrorBoundary, { name: `Carousel ${componentType}` },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(CollectionHeader, { title: carouselTitle, heading: carouselHeading, link: carouselLink, linkEndIcon: carouselLinkEndIcon, buttonName: buttonLabel, separator: componentType === 'tidbit' }),
            React.createElement("div", { className: CarouselWrapperClasses.join(' ') },
                React.createElement("div", { className: styles['slides-wrapper'] },
                    React.createElement(CarouselArrows, { className: styles['arrow-buttons'], onButtonClick: handleArrowClick, size: 'small', variant: 'outline' }),
                    React.createElement(Swiper, { onBeforeInit: (swiper) => {
                            swiperRef.current = swiper;
                        }, onActiveIndexChange: (swiper) => {
                            setActiveIndex(swiper.realIndex);
                        }, allowTouchMove: dataArray.length > slidesPerView[2], loop: true, modules: [A11y], spaceBetween: spaceBetween[2], slidesPerView: slidesPerView[2], slidesPerGroup: slidesPerView[2], breakpoints: {
                            600: {
                                allowTouchMove: dataArray.length >
                                    slidesPerView[1],
                                slidesPerView: slidesPerView[1],
                                slidesPerGroup: slidesPerView[1],
                                spaceBetween: spaceBetween[1],
                            },
                            1000: {
                                allowTouchMove: dataArray.length >
                                    slidesPerView[0],
                                slidesPerView: slidesPerView[0],
                                slidesPerGroup: slidesPerView[0],
                                spaceBetween: spaceBetween[0],
                            },
                        } }, dataArray.map((datum, index) => (React.createElement(SwiperSlide, { key: 'id' in datum ? datum.id : index, className: styles['container-root'] },
                        React.createElement(Suspense, { fallback: fallback || (React.createElement("div", { className: styles['suspense-fallback'] })) }, React.createElement(Component, {
                            className: styles['component-container'],
                            ...datum,
                            ...args,
                        }))))))),
                React.createElement(CarouselPositionIndicator, { className: `${styles['position-indicator']} ${styles.desktop}`, totalPages: Math.ceil(dataArray.length / slidesPerView[0]), page: Math.min(Math.ceil(activeIndex / slidesPerView[0] + 1), Math.ceil(dataArray.length / slidesPerView[0])) }),
                React.createElement(CarouselPositionIndicator, { className: `${styles['position-indicator']} ${styles.tablet}`, totalPages: Math.ceil(dataArray.length / slidesPerView[1]), page: Math.min(Math.ceil(activeIndex / slidesPerView[1] + 1), Math.ceil(dataArray.length / slidesPerView[1])) }),
                React.createElement(CarouselPositionIndicator, { className: `${styles['position-indicator']} ${styles.mobile}`, totalPages: Math.ceil(dataArray.length / slidesPerView[2]), page: Math.min(Math.ceil(activeIndex / slidesPerView[2] + 1), Math.ceil(dataArray.length / slidesPerView[2])) }),
                React.createElement(ActiveSlideIndicator, { ref: dotsRef, className: styles.dots, totalSlides: dataArray.length, activeSlide: activeIndex, setActiveSlide: setActiveIndex, colorVariant: 'dark', size: 'large' })))));
};
export default Carousel;
