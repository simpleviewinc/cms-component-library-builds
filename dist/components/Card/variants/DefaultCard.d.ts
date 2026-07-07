import React from 'react';
import { CardLayoutTemplateProps } from './CardLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export type DefaultCardProps = Pick<SVSharedCollectionTypeBase, 'description' | 'photoCredit'> & CardLayoutTemplateProps;
declare const DefaultCard: ({ description, heading, photoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: DefaultCardProps) => React.JSX.Element;
export default DefaultCard;
