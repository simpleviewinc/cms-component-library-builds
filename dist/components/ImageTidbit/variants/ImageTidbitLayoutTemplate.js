import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import SlideMedia from '../../SlideMedia';
import DateComponent from '../../Date';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../ImageTidbit.module.css';
const ImageTidbitLayoutTemplate = ({ id, title, link, asset, nextDate, favoritesKey, hasTripBuilder, heading = 2, titleSize = 'textLg', children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['image-tidbit', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement("article", { className: classes, ref: ref, ...otherProps },
        React.createElement("div", { className: styles['content-wrapper'] },
            React.createElement(WrapLink, { className: styles['title-wrapper'], link: link },
                React.createElement(Text, { className: styles.title, as: `h${heading}`, variant: titleSize, weight: 'semibold' }, title)),
            children),
        React.createElement("div", { className: styles['image-wrapper'] },
            nextDate && (React.createElement(DateComponent, { className: styles['date-sticker'], variant: 'stickerVertical', date: nextDate })),
            asset && (React.createElement(SlideMedia, { asset: asset, aspectRatio: [1, 1], favBtnPadding: 8, hasTripBuilder: hasTripBuilder, favoritesData: id && favoritesKey
                    ? {
                        type: favoritesKey,
                        id,
                    }
                    : undefined })))));
};
export default ImageTidbitLayoutTemplate;
