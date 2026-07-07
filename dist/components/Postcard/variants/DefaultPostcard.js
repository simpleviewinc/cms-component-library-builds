import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import PostcardLayout from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './DefaultPostcard.module.css';
const DefaultPostcard = ({ heading = 2, hidePhotoCredit, hidePhotoCreditIcon, className = '', description, ref, ...otherProps }) => {
    const { sponsored } = otherProps;
    const classes = getClasses({
        classes: [
            'slide',
            'postcard-default',
            sponsored ? 'sponsored' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(PostcardLayout, { ref: ref, className: classes, sponsored: sponsored, heading: heading, hidePhotoCredit: hidePhotoCredit, hidePhotoCreditIcon: hidePhotoCreditIcon, ...otherProps },
        React.createElement("div", { className: styles['text-content'] }, description && (React.createElement(LineClamp, { maxLine: 2 },
            React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(description) }))))));
};
export default DefaultPostcard;
