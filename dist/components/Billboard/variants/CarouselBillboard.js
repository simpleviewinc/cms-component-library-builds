import React, { useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y } from 'swiper';
import 'swiper/swiper.min.css';
import { getClasses } from '../../../lib/componentLib';
import BillboardLayoutTemplate, { BillboardSlide, } from './BillboardLayoutTemplate';
import CarouselArrows from '../../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../../Pagination/ActiveSlideIndicator';
import styles from './CarouselBillboard.module.css';
const CarouselBillboard = ({ data, titleID, heading = 2, hidePhotoCreditIcon = false, hideButtonLink = false, buttonText = 'Learn More', hideSubtitle = false, hideDescription = false, className = '', ref, ...otherProps }) => {
    var _a;
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);
    const dotsRef = useRef(null);
    const classes = getClasses({
        classes: ['billboard-carousel', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sliderSettings = {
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
    function handleArrowClick(dir) {
        var _a, _b;
        if (dir === 'prev')
            (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev();
        if (dir === 'next')
            (_b = swiperRef.current) === null || _b === void 0 ? void 0 : _b.slideNext();
    }
    useEffect(() => {
        const dotsEl = dotsRef === null || dotsRef === void 0 ? void 0 : dotsRef.current;
        if (!dotsEl)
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
    }, []);
    return (React.createElement(BillboardLayoutTemplate, { ref: ref, className: classes, titleID: titleID, ...otherProps },
        React.createElement("div", { className: 'sr-only', "aria-live": 'assertive' },
            "Slide ",
            activeIndex + 1,
            " of ",
            data.length,
            ":",
            ' ',
            ((_a = data[activeIndex].asset) === null || _a === void 0 ? void 0 : _a.altText) ||
                data[activeIndex].title),
        data.length > 1 && (React.createElement(React.Fragment, null,
            React.createElement(CarouselArrows, { className: styles['arrow-buttons'], onButtonClick: handleArrowClick }),
            React.createElement(ActiveSlideIndicator, { ref: dotsRef, className: styles.dots, totalSlides: data.length, activeSlide: activeIndex, setActiveSlide: setActiveIndex, size: 'large' }))),
        React.createElement(Swiper, { ...sliderSettings }, data.map((item, index) => {
            return (React.createElement(SwiperSlide, { key: item.id },
                React.createElement(BillboardSlide, { data: item, titleID: index === 0 ? titleID : undefined, heading: heading, photoCredit: item.credit, hidePhotoCreditIcon: hidePhotoCreditIcon, hideButtonLink: hideButtonLink, buttonText: item.ctaLabel || buttonText, hideSubtitle: hideSubtitle, hideDescription: hideDescription, variant: 'carousel' })));
        }))));
};
export default CarouselBillboard;
