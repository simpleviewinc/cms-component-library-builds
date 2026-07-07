import React from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
const MediaGalleryCard = ({ albumCount, description, heading = 2, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-media-gallery', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, sticker: React.createElement(AlbumCount, { albumCount: albumCount }, (count) => (React.createElement(Sticker, { "aria-hidden": 'true', className: styles['card-media-tag'], startIcon: {
                def: faCamera,
            }, colorVariant: 'dark', size: 'large', title: String(count) }))), ...otherProps, className: classes }, description && (React.createElement(LineClamp, { maxLine: 3 },
        React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(description) })))));
};
export default MediaGalleryCard;
