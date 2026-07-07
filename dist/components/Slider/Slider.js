import React, { Children, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Thumbs } from 'swiper';
import 'swiper/swiper.min.css';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Slider.module.css';
/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
const Slider = ({ slidesPerView = 1, centeredSlides = false, showDots = false, spaceBetween = 12, className = '', children, thumbnails, ref, }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(undefined);
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);
    const swiperThumbnailRef = useRef(null);
    const classes = getClasses({
        classes: ['slider', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const modules = [A11y];
    if (thumbnails) {
        modules.push(Thumbs);
    }
    let slidesToShow = 1;
    let breakpoints;
    if (typeof slidesPerView === 'object') {
        slidesToShow = slidesPerView.default || 1;
        breakpoints = slidesPerView.breakpoints;
    }
    return (React.createElement(ErrorBoundary, { name: 'Slider' },
        React.createElement("div", { ref: ref, className: classes },
            React.createElement("div", { className: styles['slider-cont'] },
                React.createElement("button", { "data-nav-direction": 'prev', "aria-label": 'Previous Slide', type: 'button', className: `${styles['nav-button']} slider-nav-button prev`, onClick: () => { var _a; return (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev(); } },
                    React.createElement("i", { "aria-hidden": 'true', className: styles['nav-button-icon'] }, "prev")),
                React.createElement(Swiper, { centeredSlides: (thumbnails === null || thumbnails === void 0 ? void 0 : thumbnails.length) ? false : centeredSlides, onBeforeInit: (swiper) => {
                        swiperRef.current = swiper;
                    }, onActiveIndexChange: (swiper) => {
                        setActiveIndex(swiper.realIndex);
                    }, loop: true, slidesPerView: (thumbnails === null || thumbnails === void 0 ? void 0 : thumbnails.length) ? 1 : slidesToShow, spaceBetween: spaceBetween, breakpoints: (thumbnails === null || thumbnails === void 0 ? void 0 : thumbnails.length) ? undefined : breakpoints, thumbs: (thumbnails === null || thumbnails === void 0 ? void 0 : thumbnails.length) &&
                        !(thumbsSwiper === null || thumbsSwiper === void 0 ? void 0 : thumbsSwiper.destroyed)
                        ? { swiper: thumbsSwiper }
                        : undefined, modules: modules }, Children.map(children, (child) => (React.createElement(SwiperSlide, null, child)))),
                React.createElement("button", { "data-nav-direction": 'next', "aria-label": 'Next Slide', type: 'button', className: `${styles['nav-button']} slider-nav-button next`, onClick: () => { var _a; return (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slideNext(); } },
                    React.createElement("i", { "aria-hidden": 'true', className: styles['nav-button-icon'] }, "next")),
                showDots && (React.createElement("div", { style: { margin: `${spaceBetween}px 0` }, className: styles['dots-cont'] }, children.map((_, index) => (React.createElement("button", { type: 'button', "aria-label": `Jump to slide ${index + 1}`, 
                    // the dots are static and will never change order
                    // eslint-disable-next-line react/no-array-index-key
                    key: index, className: `${styles.dot} ${activeIndex === index
                        ? styles.active
                        : ''}`, onClick: () => {
                        var _a;
                        (_a = swiperRef === null || swiperRef === void 0 ? void 0 : swiperRef.current) === null || _a === void 0 ? void 0 : _a.slideTo(index + 1);
                        setActiveIndex(index);
                    } })))))),
            (thumbnails === null || thumbnails === void 0 ? void 0 : thumbnails.length) && (React.createElement("div", { className: styles['slider-cont'] },
                React.createElement("button", { "data-nav-direction": 'prev', "aria-label": 'Previous Slide', type: 'button', className: styles['nav-button'], onClick: () => { var _a; return (_a = swiperThumbnailRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev(); } },
                    React.createElement("i", { "aria-hidden": 'true', className: styles['nav-button-icon'] }, "prev")),
                React.createElement(Swiper, { centeredSlides: centeredSlides, onBeforeInit: (swiper) => {
                        swiperThumbnailRef.current = swiper;
                    }, loop: true, allowTouchMove: false, breakpoints: breakpoints, slidesPerView: slidesToShow, spaceBetween: spaceBetween, onSwiper: setThumbsSwiper, watchSlidesProgress: true, modules: modules, style: { marginTop: spaceBetween } }, Children.map(thumbnails, (child) => (React.createElement(SwiperSlide, null, child)))),
                React.createElement("button", { "data-nav-direction": 'next', "aria-label": 'Next Slide', type: 'button', className: styles['nav-button'], onClick: () => { var _a; return (_a = swiperThumbnailRef.current) === null || _a === void 0 ? void 0 : _a.slideNext(); } },
                    React.createElement("i", { "aria-hidden": 'true', className: styles['nav-button-icon'] }, "next")))))));
};
export default Slider;
