import React, { forwardRef } from 'react';
import { faAngleRight, faTag } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import Link from '../../Link';
import Sticker from '../../Sticker';
import { Text } from '../../Text';
import styles from '../variants/LodgingSlide.module.css';
const LEOSlideBookingContent = forwardRef(function LEOSlideBookingContent({ booking: { averagePrice: averagePriceNum, numberOfDeals, supplier, }, rateLabel, ...otherProps }, ref) {
    var _a;
    const url = supplier === null || supplier === void 0 ? void 0 : supplier.url;
    // TODO Using toLocaleString here could be problematic for SSR,
    // since the server may have a different locale than the client
    // and that'll throw a hydration error.
    const averagePrice = averagePriceNum === null || averagePriceNum === void 0 ? void 0 : averagePriceNum.toLocaleString();
    const averagePriceLen = (_a = averagePrice === null || averagePrice === void 0 ? void 0 : averagePrice.length) !== null && _a !== void 0 ? _a : 0;
    const dealsSticker = numberOfDeals && (React.createElement(Sticker, { className: styles['booking-sticker'], endIcon: url
            ? {
                def: faAngleRight,
            }
            : undefined, startIcon: { def: faTag }, size: 'medium', title: `${numberOfDeals} Deal${numberOfDeals !== 1 ? 's' : ''}` }));
    return (React.createElement(ErrorBoundary, { name: 'LEOSlideBookingContent' },
        React.createElement("div", { className: styles['booking-content'], ref: ref, ...otherProps },
            dealsSticker &&
                (url ? (React.createElement(Link, { className: styles['booking-sticker-link'], to: { url }, variant: 'link' }, dealsSticker)) : (dealsSticker)),
            (averagePrice || url) && (React.createElement("div", { className: styles['booking-rates-wrapper'] },
                averagePrice && (React.createElement("div", { className: styles['booking-rate'] },
                    React.createElement(Text, { className: styles.average, variant: 'textTiny', weight: 'medium' }, averagePriceLen > 9
                        ? 'Click to see the average price per\u00A0night' // ensures that night is never orphaned on wrap
                        : rateLabel),
                    React.createElement(Text, { className: `${styles.price} ${averagePriceLen > 8
                            ? styles['long-rate']
                            : ''} ${averagePriceLen > 9
                            ? styles['hide-rate']
                            : ''}`, variant: 'textXl', weight: 'bold' },
                        "$",
                        averagePrice))),
                url && (React.createElement(Link, { className: styles['view-rates-button'], to: { url }, size: 'small', variant: 'primary' }, "View Rates")))))));
});
export default LEOSlideBookingContent;
