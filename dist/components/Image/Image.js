import React, { useState, useEffect, useRef, } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Image.module.css';
/**
 * The Image component outputs a responsive `<picture>` tag with image sources for each provided breakpoint
 */
const Image = ({ id, sources, defaultSource, altText = '', className = '', loading = 'lazy', dimensions = 'auto', ref, ...props }) => {
    var _a;
    if (!id) {
        if (typeof process !== 'undefined' &&
            ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.error('Image component requires an `id` prop');
        }
    }
    const [imageLoaded, setImageLoaded] = useState(false);
    const imgRef = useRef(null);
    useEffect(() => {
        var _a;
        // Check if the image is already cached/loaded when component mounts
        if ((_a = imgRef.current) === null || _a === void 0 ? void 0 : _a.complete) {
            setImageLoaded(true);
        }
    }, [defaultSource.url]);
    const classes = getClasses({
        classes: [
            'image',
            `dimensions-${dimensions}`,
            imageLoaded ? 'loaded' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const Img = 'img';
    return (React.createElement(ErrorBoundary, { name: 'Image' },
        React.createElement("picture", { ref: ref },
            !!sources &&
                !!sources.length &&
                sources.map((source) => {
                    return (React.createElement("source", { key: source.url, srcSet: source.url, media: source.minScreenWidth
                            ? `screen and (min-width: ${source.minScreenWidth})`
                            : undefined, type: `image/${source.type}` }));
                }),
            React.createElement(Img, { ref: imgRef, className: classes, src: defaultSource.url, alt: altText, loading: loading, fetchPriority: loading === 'lazy' ? 'low' : 'high', width: defaultSource.width || undefined, height: defaultSource.height || undefined, onLoad: () => setImageLoaded(true), ...props }))));
};
export default Image;
