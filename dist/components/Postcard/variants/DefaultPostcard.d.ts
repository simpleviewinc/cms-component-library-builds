import React from 'react';
import { PostcardLayoutProps } from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface DefaultPostcardProps extends PostcardLayoutProps, Pick<SVSharedCollectionTypeBase, 'description'> {
}
declare const DefaultPostcard: ({ heading, hidePhotoCredit, hidePhotoCreditIcon, className, description, ref, ...otherProps }: DefaultPostcardProps) => React.JSX.Element;
export default DefaultPostcard;
