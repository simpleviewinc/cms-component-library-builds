import React from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import styles from '../ImageTidbit.module.css';
const MediaGalleryImageTidbit = ({ heading = 2, className = '', albumCount, description, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, ...otherProps },
        React.createElement(AlbumCount, { albumCount: albumCount }, (count) => (React.createElement("div", { className: `${styles['meta-text']} ${styles['icon-text']} ${styles['media-tag']}` },
            React.createElement(Icon, { def: faCamera, className: styles['mg-camera-icon'], iconSize: 'sm', widthType: 'inherit' }),
            React.createElement(Text, { variant: 'textSm', as: 'span' }, count)))),
        description && (React.createElement(LineClamp, { maxLine: 2 },
            React.createElement(Text, { className: styles.description, variant: 'bodySm', ...injectDangerousHtml(description) })))));
};
export default MediaGalleryImageTidbit;
