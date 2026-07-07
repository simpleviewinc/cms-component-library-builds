import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import ImageBox from '../ImageBox/ImageBox';
import styles from './ImageBoxGrid.module.css';
/**
 * The ImageBoxGrid component displays up to three ImageBox components in set grid layouts.
 * Accepts MediaType images with generated sources.
 */
const ImageBoxGrid = ({ images, hideAllPhotoCredits = false, hideAllCaptions = false, className = '', ref, ...otherProps }) => {
    var _a;
    const classes = getClasses({
        classes: [
            'image-box-grid',
            images.length > 3
                ? `slide-count-3`
                : `slide-count-${images.length}`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    let imageBoxes = images;
    if (images.length > 3) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`ImageBoxGrid supports a maximum of 3 images. The rest will not display.`);
        }
        imageBoxes = images.slice(0, 3);
    }
    return (React.createElement(ErrorBoundary, { name: 'ImageBoxGrid' },
        React.createElement("section", { ref: ref, className: classes, ...otherProps }, imageBoxes.map((imageBox) => (React.createElement(ImageBox, { key: imageBox.image.id, image: imageBox.image, caption: hideAllCaptions
                ? undefined
                : imageBox.caption, hidePhotoCredit: hideAllPhotoCredits
                ? true
                : imageBox.hidePhotoCredit, hidePhotoCreditIcon: imageBox.hidePhotoCreditIcon }))))));
};
export default ImageBoxGrid;
