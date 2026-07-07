import React, { useState, useRef, useEffect } from 'react';
import { isDivVariant, } from '../billboard-types';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import PhotoCredit from '../../PhotoCredit';
import SlideMedia from '../../SlideMedia';
import Image from '../../Image';
import Link from '../../Link';
import styles from '../Billboard.module.css';
const BillboardLayoutTemplate = ({ titleID, children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: className.trim().split(' '),
        cssModules: [styles],
    });
    return (React.createElement("section", { className: classes, ref: ref, "aria-labelledby": `${titleID}_title`, ...otherProps },
        React.createElement("div", { className: styles['billboard-inner'] }, children)));
};
export const BillboardSlide = (props) => {
    var _a, _b;
    const { data, titleID = undefined, heading = 1, photoCredit = undefined, hidePhotoCreditIcon = false, hideButtonLink = false, buttonText = 'Learn More', hideSubtitle = false, hideDescription = false, variant = 'classic', titleGraphic = undefined, video = undefined, className = '', ...otherProps } = props;
    const [videoSource, setVideoSource] = useState(null);
    const [videoFailedToLoad, setVideoFailedToLoad] = useState(false);
    const [videoReady, setVideoReady] = useState(false);
    const playerRef = useRef(null);
    const classes = getClasses({
        classes: [
            'billboard-slide',
            videoReady ? 'video-loaded' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const subtitle = (() => {
        var _a;
        if (data.sponsored)
            return 'Sponsored';
        if (((_a = data.subtitle) === null || _a === void 0 ? void 0 : _a.trim().length) && !hideSubtitle)
            return data.subtitle;
        return undefined;
    })();
    const description = (React.createElement(Text, { className: styles['billboard-description'], variant: 'bodySm', weight: 'medium' }, data.description));
    const descriptionRender = (() => {
        if (data.sponsored)
            return description;
        if (hideDescription)
            return null;
        return (React.createElement(LineClamp, { className: styles['billboard-description-clamp'], maxLine: 2 }, description));
    })();
    const imageRender = (React.createElement("div", { className: styles['billboard-image-outer'] },
        !!(photoCredit === null || photoCredit === void 0 ? void 0 : photoCredit.trim().length) && (React.createElement(PhotoCredit, { className: styles['billboard-credit'], hideIcon: hidePhotoCreditIcon, variant: 'contained', title: photoCredit })),
        data.asset && (React.createElement(SlideMedia, { className: styles['billboard-img-cont'], asset: data.asset, "aria-label": data.title })),
        variant === 'video' && !!video && (React.createElement("div", { className: styles['video-outer'] },
            React.createElement("video", { ref: playerRef, className: styles['billboard-video-player'], autoPlay: true, loop: true, muted: true, playsInline: true },
                !!videoSource && (React.createElement("source", { src: videoSource, type: 'video/mp4' })),
                !!((_a = video.tracks) === null || _a === void 0 ? void 0 : _a.length) &&
                    !!videoSource &&
                    video.tracks.map((track) => {
                        return (React.createElement("track", { key: `track-${track.srclang}`, label: track.label, kind: track.kind, srcLang: track.srclang, src: track.src, default: track.isDefault }));
                    }))))));
    useEffect(() => {
        const vidRef = playerRef === null || playerRef === void 0 ? void 0 : playerRef.current;
        let timeout;
        if (!vidRef ||
            variant !== 'video' ||
            !(video === null || video === void 0 ? void 0 : video.url) ||
            videoFailedToLoad)
            return () => { };
        if (!videoSource) {
            setVideoSource(video.url);
            return () => { };
        }
        vidRef.load();
        function handleVideoLoad() {
            if (timeout)
                clearTimeout(timeout);
            setVideoReady(true);
        }
        vidRef.addEventListener('canplaythrough', handleVideoLoad);
        timeout = setTimeout(() => {
            setVideoSource(null);
            setVideoFailedToLoad(true);
        }, 10000); // give it 10 seconds
        return () => {
            vidRef.removeEventListener('canplaythrough', handleVideoLoad);
        };
    }, [videoSource, variant, video === null || video === void 0 ? void 0 : video.url, videoFailedToLoad]);
    const innerContent = (React.createElement(React.Fragment, null,
        React.createElement("div", { className: styles['billboard-details'] }, variant === 'slim' ? (React.createElement(Text, { className: styles['billboard-title'], id: `${data.id}_title`, as: `h${heading}`, variant: 'displayXs', weight: 'semibold' }, data.title)) : (React.createElement(React.Fragment, null,
            React.createElement("div", { className: styles['billboard-content'] },
                variant === 'video' && !!titleGraphic && (React.createElement(Image, { className: styles['title-graphic'], defaultSource: {
                        url: titleGraphic.url,
                    }, id: titleGraphic.id, "aria-hidden": 'true' })),
                React.createElement("hgroup", { role: 'group', "aria-roledescription": 'Heading Group' },
                    !!subtitle && (React.createElement(Text, { className: styles['billboard-subtitle'], variant: variant === 'video'
                            ? 'textMd'
                            : 'textSm', weight: 'medium', "aria-roledescription": 'subtitle' }, subtitle)),
                    React.createElement(Text, { className: styles['billboard-title'], id: titleID
                            ? `${titleID}_title`
                            : undefined, as: `h${heading}`, variant: 'displayXs', weight: 'semibold' }, data.title)),
                !!((_b = data.description) === null || _b === void 0 ? void 0 : _b.trim().length) &&
                    descriptionRender),
            !!data.link &&
                !!data.link.url &&
                !hideButtonLink &&
                buttonText !== '' && (React.createElement(Link, { to: data.link, size: 'medium', variant: 'primary', className: styles['billboard-button'] }, buttonText))))),
        imageRender));
    if (isDivVariant(props)) {
        return (React.createElement("div", { className: classes, ...otherProps }, innerContent));
    }
    return (React.createElement("article", { className: classes, ...otherProps }, innerContent));
};
export default BillboardLayoutTemplate;
