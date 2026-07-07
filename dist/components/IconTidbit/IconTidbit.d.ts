import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../types/shared';
export type IconTidbitProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'description'> & {
    /**
     * The icon to display. Can be a FontAwesome icon definition, a short string (max 3 characters), or a number (0-999).
     */
    icon?: IconDefinition | string | number;
} & SVComponentWithRef<'article'>;
/**
 * The IconTidbit component displays an icon with a title and description.
 */
declare const IconTidbit: ({ title, description, icon, link, heading, className, ref, ...args }: IconTidbitProps) => React.JSX.Element;
export default IconTidbit;
