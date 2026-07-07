import React from 'react';
import ImageTidbitLayoutTemplate from './ImageTidbitLayoutTemplate';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import { Text } from '../../Text';
import { getClasses } from '../../../lib/componentLib';
import { injectDangerousHtml } from '../../../utils/utils';
import styles from '../ImageTidbit.module.css';
const DefaultImageTidbit = ({ heading = 2, hidePhotoCredit = false, className = '', description, credit, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ImageTidbitLayoutTemplate, { className: classes, heading: heading, ref: ref, ...otherProps },
        description && (React.createElement(LineClamp, { maxLine: 2 },
            React.createElement(Text, { className: styles.description, variant: 'bodySm', ...injectDangerousHtml(description) }))),
        !hidePhotoCredit && credit && (React.createElement(PhotoCredit, { className: styles['photo-credit'], variant: 'uncontained', title: credit }))));
};
export default DefaultImageTidbit;
