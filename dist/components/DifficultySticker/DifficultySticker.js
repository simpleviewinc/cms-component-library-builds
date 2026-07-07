import React from 'react';
import { faCircle } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DifficultySticker.module.css';
export var DifficultyLevel;
(function (DifficultyLevel) {
    DifficultyLevel["easy"] = "difficulty-easy";
    DifficultyLevel["moderate"] = "difficulty-moderate";
    DifficultyLevel["difficult"] = "difficulty-difficult";
})(DifficultyLevel || (DifficultyLevel = {}));
const DifficultySticker = ({ className = '', level, label, startIcon = faCircle, ref, ...props }) => {
    const classes = getClasses({
        classes: [
            'difficulty-sticker',
            DifficultyLevel[level],
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const defaultLabel = {
        easy: 'Easy',
        moderate: 'Moderate',
        difficult: 'Difficult',
    };
    return (React.createElement(ErrorBoundary, { name: 'Difficulty Sticker' },
        React.createElement("span", { ref: ref, className: classes, "aria-label": `${level} difficulty`, ...props },
            React.createElement(Sticker, { title: label || defaultLabel[level], startIcon: {
                    def: startIcon,
                } }))));
};
export default DifficultySticker;
