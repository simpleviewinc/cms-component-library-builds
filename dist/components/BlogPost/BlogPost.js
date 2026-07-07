import React, { useEffect, useState, useRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { useBoundingClientRect } from '../../hooks';
import ImageBox from '../ImageBox';
import AvatarGroup from '../AvatarGroup';
import ShareButton from '../ShareButton';
import YouMayAlsoLike from '../YouMayAlsoLike';
import styles from './BlogPost.module.css';
/**
 * The blog post content.
 */
const BlogPost = ({ title, description, categories, updated, avatarGroupProps, imageBoxProps, shareButtonProps, tags, relatedBlogProps, avatarDateLocale, children, className = '', ref, ...otherProps }) => {
    var _a, _b, _c, _d;
    const classes = getClasses({
        classes: ['blog-post', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const clientRef = useRef(null);
    const instanceRef = (ref ||
        clientRef);
    const clientBounds = useBoundingClientRect(instanceRef);
    const [shareText, setShareText] = useState(shareButtonProps === null || shareButtonProps === void 0 ? void 0 : shareButtonProps.buttonText);
    const [avatarSize, setAvatarSize] = useState('md');
    useEffect(() => {
        if (clientBounds && (clientBounds === null || clientBounds === void 0 ? void 0 : clientBounds.width) > 600) {
            setAvatarSize('lg');
            setShareText('Share');
        }
        else {
            setAvatarSize('md');
            setShareText(undefined);
        }
    }, [clientBounds]);
    let avatarSubtitle;
    if (updated) {
        let localeString;
        if ((avatarDateLocale === null || avatarDateLocale === void 0 ? void 0 : avatarDateLocale.locales) !== undefined) {
            localeString = avatarDateLocale === null || avatarDateLocale === void 0 ? void 0 : avatarDateLocale.locales;
        }
        else {
            localeString = ((_a = window.navigator) === null || _a === void 0 ? void 0 : _a.language) || 'en-US';
        }
        let localeOptions;
        if ((avatarDateLocale === null || avatarDateLocale === void 0 ? void 0 : avatarDateLocale.options) !== undefined) {
            localeOptions = avatarDateLocale === null || avatarDateLocale === void 0 ? void 0 : avatarDateLocale.options;
        }
        else {
            localeOptions = {
                dateStyle: 'medium',
            };
        }
        avatarSubtitle = `${new Date(updated).toLocaleDateString(localeString, localeOptions)}`;
    }
    return (React.createElement(ErrorBoundary, { name: 'BlogPost' },
        React.createElement("div", { ref: instanceRef, className: classes, ...otherProps },
            React.createElement("div", { className: styles.header },
                React.createElement("p", { className: styles.subtitle }, categories === null || categories === void 0 ? void 0 : categories[0].title),
                React.createElement("h1", { className: styles.title }, title),
                React.createElement("div", { className: styles['header-info'] },
                    avatarGroupProps && (React.createElement(AvatarGroup, { sizeVariant: (_b = avatarGroupProps.sizeVariant) !== null && _b !== void 0 ? _b : avatarSize, link: avatarGroupProps === null || avatarGroupProps === void 0 ? void 0 : avatarGroupProps.link, "aria-label": (avatarGroupProps === null || avatarGroupProps === void 0 ? void 0 : avatarGroupProps['aria-label']) ||
                            `Author: ${avatarGroupProps === null || avatarGroupProps === void 0 ? void 0 : avatarGroupProps.headerText}`, headerText: avatarGroupProps === null || avatarGroupProps === void 0 ? void 0 : avatarGroupProps.headerText, subHeaderText: (avatarGroupProps === null || avatarGroupProps === void 0 ? void 0 : avatarGroupProps.subHeaderText) ||
                            avatarSubtitle, avatarData: avatarGroupProps.avatarData })),
                    React.createElement(ShareButton, { colorVariant: (_c = shareButtonProps === null || shareButtonProps === void 0 ? void 0 : shareButtonProps.colorVariant) !== null && _c !== void 0 ? _c : 'light', popoverArgs: (shareButtonProps === null || shareButtonProps === void 0 ? void 0 : shareButtonProps.popoverArgs) || {
                            placement: {
                                anchor: 'relative',
                                position: 'bottom',
                                alignment: 'end',
                                gap: 5,
                            },
                            dismiss: 'auto',
                        }, buttonIcon: shareButtonProps === null || shareButtonProps === void 0 ? void 0 : shareButtonProps.buttonIcon, buttonText: shareText }))),
            imageBoxProps && (React.createElement(ImageBox, { className: styles['image-box'], ...imageBoxProps, fullwidth: true, caption: (_d = imageBoxProps === null || imageBoxProps === void 0 ? void 0 : imageBoxProps.caption) !== null && _d !== void 0 ? _d : imageBoxProps.image.caption })),
            React.createElement("div", { className: styles.content },
                description && !children && (React.createElement("div", { className: styles['dangerous-content'], "data-inner-html": true, 
                    // eslint-disable-next-line react/no-danger
                    dangerouslySetInnerHTML: {
                        __html: description,
                    } })),
                children && (React.createElement("div", { className: styles['children-content'] }, children))),
            React.createElement("div", { className: styles.footer },
                React.createElement("div", null,
                    React.createElement("div", { className: styles.divider }),
                    React.createElement("div", { className: styles['category-tag'] },
                        React.createElement("p", { className: styles.category },
                            React.createElement("span", { className: styles['span-key'] },
                                "Categories:",
                                ' '), categories === null || categories === void 0 ? void 0 :
                            categories.map((cat) => cat.title).join(', ')),
                        React.createElement("p", { className: styles.tag },
                            React.createElement("span", { className: styles['span-key'] },
                                "Tags:",
                                ' '), tags === null || tags === void 0 ? void 0 :
                            tags.map((tag) => tag.title).join(', ')))),
                relatedBlogProps && (React.createElement(YouMayAlsoLike, { className: styles.related, ...relatedBlogProps, fullwidth: true }))))));
};
export default BlogPost;
