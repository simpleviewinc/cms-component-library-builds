import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import Icon from '../Icon';
import { WrapLink } from '../Link';
import styles from './Avatar.module.css';
export var AvatarSizes;
(function (AvatarSizes) {
    AvatarSizes["xs"] = "1.5";
    AvatarSizes["sm"] = "2";
    AvatarSizes["md"] = "2.5";
    AvatarSizes["lg"] = "3";
    AvatarSizes["xl"] = "3.5";
    AvatarSizes["2xl"] = "4";
})(AvatarSizes || (AvatarSizes = {}));
export var AvatarSvgIconSizes;
(function (AvatarSvgIconSizes) {
    AvatarSvgIconSizes["xs"] = "1";
    AvatarSvgIconSizes["sm"] = "1.25";
    AvatarSvgIconSizes["md"] = "1.5";
    AvatarSvgIconSizes["lg"] = "1.75";
    AvatarSvgIconSizes["xl"] = "2";
    AvatarSvgIconSizes["2xl"] = "2";
})(AvatarSvgIconSizes || (AvatarSvgIconSizes = {}));
/**
 * An avatar that displays an image or icon.
 */
const Avatar = ({ avatarAsset, avatarDefaultAsset, avatarSize = 'md', customSize, avatarLink, style, className = '', ref, ...otherProps }) => {
    const ariaLabel = otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    const asset = avatarAsset || avatarDefaultAsset;
    const isImageType = () => {
        return asset.defaultSource !== undefined;
    };
    const isIconProps = () => {
        return asset.def !== undefined;
    };
    const isSvgType = () => {
        return React.isValidElement(asset);
    };
    const classes = getClasses({
        classes: [
            'avatar',
            avatarSize === '2xl' ? 'xxl' : avatarSize,
            isIconProps() === true ? 'icon' : '',
            isImageType() === true ? 'image' : '',
            isSvgType() === true ? 'svg' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const avatarIconAsset = isIconProps() === true ? asset : undefined;
    const avatarImageAsset = isImageType() === true ? asset : undefined;
    const avatarSvgAsset = isSvgType() === true ? asset : undefined;
    const avatarWidth = avatarSize === 'custom'
        ? Number(customSize)
        : Number(AvatarSizes[avatarSize]);
    const avatarSvgIconWidth = avatarSize === 'custom'
        ? Number(customSize)
        : Number(AvatarSvgIconSizes[avatarSize]);
    const avatarStyles = {
        '--avatar-width': `${avatarWidth}rem`,
        ...style,
    };
    return (React.createElement(ErrorBoundary, { name: 'Avatar' },
        React.createElement("div", { ref: ref, className: classes, style: avatarStyles, ...sanitizedArgs },
            React.createElement(WrapLink, { link: avatarLink, className: styles['avatar-wrapper'], "aria-label": ariaLabel },
                avatarImageAsset && (React.createElement(Image, { sources: avatarImageAsset.sources, defaultSource: avatarImageAsset.defaultSource, altText: avatarImageAsset.altText, id: avatarImageAsset.id })),
                avatarIconAsset && (React.createElement(Icon, { iconSize: avatarIconAsset.iconSize || 'custom', fixedWidth: avatarIconAsset.fixedWidth || true, customSize: avatarSvgIconWidth - 0.125, ...avatarIconAsset })),
                avatarSvgAsset && avatarSvgAsset))));
};
export default Avatar;
