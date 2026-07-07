import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import SocialIconContainer from '../../SocialIconContainer';
import SocialIcon from '../../SocialIcon';
import styles from '../LEODetail.module.css';
const Socials = ({ socials, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['socials', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Socials' },
        React.createElement(SocialIconContainer, { ref: ref, className: classes, ...otherProps }, socials !== undefined &&
            socials.map(({ name, url }) => (React.createElement("li", { key: name },
                React.createElement(SocialIcon, { className: styles['social-icon'], socialName: name, sizeVariant: 'md', link: {
                        url,
                        target: '_blank',
                    } })))))));
};
export default Socials;
