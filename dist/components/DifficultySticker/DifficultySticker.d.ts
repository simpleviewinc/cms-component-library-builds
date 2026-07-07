import React from 'react';
import { IconProps } from '../Icon';
import { SVComponentWithRef } from '../../types/shared';
export declare enum DifficultyLevel {
    easy = "difficulty-easy",
    moderate = "difficulty-moderate",
    difficult = "difficulty-difficult"
}
export type DifficultyStickerProps = {
    /**
     * Sets the difficulty level and associated styling.
     */
    level: keyof typeof DifficultyLevel;
    /**
     * Sets the label of the sticker. Will default to display the selected level.
     */
    label?: string;
    /**
     * The Font Awesome icon definition
     */
    startIcon?: IconProps['def'];
} & SVComponentWithRef<'span'>;
declare const DifficultySticker: ({ className, level, label, startIcon, ref, ...props }: DifficultyStickerProps) => React.JSX.Element;
export default DifficultySticker;
