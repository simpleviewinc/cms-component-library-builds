import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';
const DefaultCard = ({ description, heading = 2, photoCredit, hidePhotoCreditIcon, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['card-slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(CardLayoutTemplate, { ref: ref, heading: heading, photoCredit: photoCredit, hidePhotoCreditIcon: hidePhotoCreditIcon, ...otherProps, className: classes }, description && (React.createElement(LineClamp, { maxLine: 3 },
        React.createElement(Text, { className: styles.description, variant: 'bodySm', weight: 'medium', ...injectDangerousHtml(description) })))));
};
export default DefaultCard;
