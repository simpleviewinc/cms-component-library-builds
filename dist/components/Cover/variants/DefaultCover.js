import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate from './CoverLayoutTemplate';
import { Text } from '../../Text';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../Cover.module.css';
const DefaultCover = ({ photoCredit = true, hidePhotoCreditIcon = false, heading = 2, className = '', description, credit, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['cover-default', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CoverLayoutTemplate, { ref: ref, heading: heading, ...otherProps, className: classes },
        description && (React.createElement(Text, { className: styles.description, as: 'div', variant: 'bodyXs', weight: 'medium' },
            React.createElement(LineClamp, { maxLine: 2 },
                React.createElement(Text, { ...injectDangerousHtml(description) })))),
        credit && !!photoCredit && (React.createElement(PhotoCredit, { className: styles['cover-photo-tag'], hideIcon: hidePhotoCreditIcon, variant: 'contained', title: credit }))));
};
export default DefaultCover;
