import React from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import styles from '../Cover.module.css';
const MediaGalleryCover = ({ heading = 2, className = '', albumCount, description, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'cover-media-gallery',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, sticker: React.createElement(AlbumCount, { albumCount: albumCount }, (count) => (React.createElement(Sticker, { "aria-hidden": 'true', className: styles['cover-media-tag'], startIcon: {
                def: faCamera,
            }, colorVariant: 'dark', size: 'large', title: String(count) }))), ...otherProps, className: classes }, description && (React.createElement(Text, { className: styles.description, variant: 'bodyXs', weight: 'medium' },
        React.createElement(LineClamp, { maxLine: 2 },
            React.createElement(Text, { as: 'span', ...injectDangerousHtml(description) }))))));
};
export default MediaGalleryCover;
