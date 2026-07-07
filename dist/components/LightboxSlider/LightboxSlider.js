import React, { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper';
import 'swiper/swiper.min.css';
import { getClasses } from '../../lib/componentLib';
import LightboxVideo from '../LightboxVideo';
import LightboxImage from '../LightboxMedia/LightboxImage';
import { Text } from '../Text';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import CarouselArrows from '../Pagination/CarouselArrows';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxSlider.module.css';
/**
 * The Lightbox Slider is used for displaying a slider in the lightbox suite and is used in the Lightbox Media component.
 */
const LightboxSlider = ({ slidesPerView = 1, centeredSlides = false, showDots = false, spaceBetween = 12, className = '', items, isOpen, size: carouselArrowSize = 'large', variant: carouselArrowVariant = 'transparent', prevIcon: carouselArrowPrevIcon, nextIcon: carouselArrowNextIcon, isPrevDisabled: carouselArrowIsPrevDisabled, isNextDisabled: carouselArrowIsNextDisabled, ref: forwardedRef, }) => {
    const [initialized, setInitialized] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [resetVideo, setResetVideo] = useState(false);
    const swiperRef = useRef(null);
    const swiperThumbnailRef = useRef(null);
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
    let breakpoints;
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
        var _a, _b;
        if (!isOpen) {
            (_a = swiperRef === null || swiperRef === void 0 ? void 0 : swiperRef.current) === null || _a === void 0 ? void 0 : _a.slideTo(1);
            (_b = swiperThumbnailRef === null || swiperThumbnailRef === void 0 ? void 0 : swiperThumbnailRef.current) === null || _b === void 0 ? void 0 : _b.slideTo(1);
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
    function handleUpdateReset(bool) {
        setResetVideo(bool);
    }
    function checkIfPlaying(id) {
        var _a;
        const sliderElements = (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.wrapperEl.children;
        let activeElement;
        for (let i = 0; i < (sliderElements === null || sliderElements === void 0 ? void 0 : sliderElements.length); i++) {
            const el = sliderElements[i];
            if (el.classList.contains('swiper-slide-active') &&
                !el.classList.contains('swiper-slide-duplicate')) {
                activeElement = el;
                break;
            }
        }
        if (isOpen &&
            activeElement &&
            id === activeElement.dataset.key) {
            return isPlaying;
        }
        return false;
    }
    function resolveSliderItemComponent(item) {
        switch (item.type) {
            case 'image':
                return (React.createElement(SwiperSlide, { key: item._id },
                    React.createElement(LightboxImage, { key: item._id, id: item._id, defaultSource: {
                            url: item.defaultImage || item.source,
                        }, caption: item.caption, credit: item.credit })));
            case 'video':
                if (item.source !== undefined) {
                    return (React.createElement(SwiperSlide, { key: item._id, "data-key": item._id }, ({ isActive }) => (React.createElement(LightboxVideo, { key: item._id, className: isActive ? 'active' : '', source: item.source, caption: item.caption, isPlaying: checkIfPlaying(item._id), onPlay: () => setIsPlaying(true), onPause: () => setIsPlaying(false), reset: resetVideo, handleReset: (bool) => handleUpdateReset(bool), isOpen: isOpen, "aria-hidden": !isActive }))));
                }
                return (React.createElement(SwiperSlide, { key: item._id },
                    React.createElement(LightboxImage, { key: item._id, id: item._id, defaultSource: {
                            url: item.defaultImage || item.source,
                        }, caption: item.caption, credit: item.credit })));
            default:
                return (React.createElement("div", { key: item._id }));
        }
    }
    const handleCarouselButtonClick = (dir) => {
        var _a, _b;
        if (dir === 'prev') {
            (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev();
        }
        else if (dir === 'next') {
            (_b = swiperRef.current) === null || _b === void 0 ? void 0 : _b.slideNext();
        }
    };
    return (React.createElement(ErrorBoundary, { name: 'Lightbox Slider' },
        React.createElement("div", { ref: forwardedRef, className: classes },
            React.createElement("div", { className: styles['grid-wrapper'] },
                React.createElement(CarouselArrows, { className: styles['navigation-buttons'], size: carouselArrowSize, variant: carouselArrowVariant, prevIcon: carouselArrowPrevIcon, nextIcon: carouselArrowNextIcon, isPrevDisabled: carouselArrowIsPrevDisabled, isNextDisabled: carouselArrowIsNextDisabled, onButtonClick: handleCarouselButtonClick }),
                React.createElement("div", { className: styles['slider-cont'] },
                    React.createElement(Swiper, { className: styles.slider, centeredSlides: centeredSlides, onBeforeInit: (swiper) => {
                            swiperRef.current = swiper;
                        }, onActiveIndexChange: (swiper) => {
                            setActiveIndex(swiper.realIndex);
                        }, onSlideChange: () => {
                            setResetVideo(true);
                        }, loop: true, slidesPerView: slidesToShow, spaceBetween: spaceBetween, breakpoints: breakpoints, modules: modules }, items.map((item) => {
                        return resolveSliderItemComponent(item);
                    }))),
                swiperRef && (React.createElement(Text, { className: styles['lightbox-slide-count'] }, `${activeIndex + 1} of ${items.length}`)),
                showDots && (React.createElement(ActiveSlideIndicator, { className: styles['indicator-dots'], activeSlide: activeIndex, totalSlides: items.length, colorVariant: 'light', size: 'large', handleIndicatorClick: (e) => {
                        var _a, _b, _c;
                        const targetEl = e.target;
                        (_a = swiperRef === null || swiperRef === void 0 ? void 0 : swiperRef.current) === null || _a === void 0 ? void 0 : _a.slideTo(Number((_b = targetEl.dataset) === null || _b === void 0 ? void 0 : _b.slideNum) +
                            1);
                        setActiveIndex(Number((_c = targetEl.dataset) === null || _c === void 0 ? void 0 : _c.slideNum));
                    } }))))));
};
export default LightboxSlider;
