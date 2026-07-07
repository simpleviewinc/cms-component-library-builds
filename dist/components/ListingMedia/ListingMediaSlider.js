import React, { Children, useState, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectFade } from 'swiper';
import 'swiper/swiper.min.css';
import 'swiper/swiper-bundle.min.css';
import CarouselArrows from '../Pagination/CarouselArrows';
import ActiveSlideIndicator from '../Pagination/ActiveSlideIndicator';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from '../Slider/Slider.module.css';
/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
const ListingMediaSlider = ({ className = '', children, ref: forwardedRef, }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [activeSRIndex, setActiveSRIndex] = useState(1);
    const [activeSRAltTag, setActiveSRAltTag] = useState('');
    const swiperRef = useRef(null);
    const classes = getClasses({
        classes: [
            'slider',
            'listing-media-slider',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const modules = [A11y, EffectFade];
    const handleCarouselButtonClick = (dir) => {
        var _a, _b;
        if (dir === 'prev') {
            (_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slidePrev();
        }
        else if (dir === 'next') {
            (_b = swiperRef.current) === null || _b === void 0 ? void 0 : _b.slideNext();
        }
    };
    useEffect(() => {
        var _a;
        setActiveSRIndex(activeIndex + 1);
        if ((_a = swiperRef.current) === null || _a === void 0 ? void 0 : _a.slides[activeIndex]) {
            const activeAltTagEl = swiperRef.current.slides[activeIndex].querySelector('[data-alt-tag');
            const activeAltTag = activeAltTagEl === null || activeAltTagEl === void 0 ? void 0 : activeAltTagEl.getAttribute('data-alt-tag');
            setActiveSRAltTag(activeAltTag || '');
        }
    }, [activeIndex]);
    return (React.createElement(ErrorBoundary, { name: 'Listing Media Slider' },
        React.createElement("div", { ref: forwardedRef, className: classes },
            React.createElement("div", { className: 'sr-only', "aria-live": 'assertive' },
                "Slide ",
                activeSRIndex,
                " of ",
                children.length,
                ".",
                ' ',
                activeSRAltTag),
            React.createElement("div", { className: styles['slider-cont'] },
                React.createElement(CarouselArrows, { onButtonClick: handleCarouselButtonClick, isPrevDisabled: activeIndex === 0, isNextDisabled: activeIndex === children.length - 1 }),
                React.createElement(Swiper, { centeredSlides: true, onBeforeInit: (swiper) => {
                        swiperRef.current = swiper;
                    }, onActiveIndexChange: (swiper) => {
                        setActiveIndex(swiper.realIndex);
                    }, loop: false, slidesPerView: 1, modules: modules, effect: 'fade' }, Children.map(children, (child) => (React.createElement(SwiperSlide, null, child)))),
                React.createElement(ActiveSlideIndicator, { activeSlide: activeIndex, totalSlides: children.length, colorVariant: 'light', size: 'small' })))));
};
export default ListingMediaSlider;
