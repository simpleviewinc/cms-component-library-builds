import React from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import PostcardLayout from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './MediaGalleryPostcard.module.css';
const MediaGalleryPostcard = ({ heading = 2, className = '', albumCount, description, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'mediagallery',
            'postcard-media-gallery',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, stickerOverlay: React.createElement(AlbumCount, { albumCount: albumCount, labelId: 'postcard-media-count' }, (count) => (React.createElement("div", { className: styles['postcard-media-tag-wrapper'] },
            React.createElement(Sticker, { role: 'img', "aria-labelledby": 'postcard-media-count', className: styles['postcard-media-tag'], startIcon: {
                    def: faCamera,
                }, colorVariant: 'dark', size: 'large', title: String(count) })))), hidePhotoCredit: true, heading: heading, ...otherProps },
        React.createElement("div", { className: styles['text-content'] }, description && (React.createElement(LineClamp, { maxLine: 2 },
            React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(description) }))))));
};
export default MediaGalleryPostcard;
