import React from 'react';
import { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export type DefaultCoverProps = Pick<SVSharedCollectionTypeBase, 'photoCredit' | 'hidePhotoCreditIcon' | 'description' | 'credit'> & CoverLayoutTemplateProps & {
    type?: 'default';
};
declare const DefaultCover: ({ photoCredit, hidePhotoCreditIcon, heading, className, description, credit, ref, ...otherProps }: DefaultCoverProps) => React.JSX.Element;
export default DefaultCover;
