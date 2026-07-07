import React from 'react';
import { ImageTidbitLayoutTemplateProps } from './ImageTidbitLayoutTemplate';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
export interface DefaultImageTidbitProps extends ImageTidbitLayoutTemplateProps, Pick<SVSharedCollectionTypeBase, 'description' | 'credit'> {
    /**
     * An option for the Default slide variant to hide or display the photo credit.
     */
    hidePhotoCredit?: boolean;
}
declare const DefaultImageTidbit: ({ heading, hidePhotoCredit, className, description, credit, ref, ...otherProps }: DefaultImageTidbitProps) => React.JSX.Element;
export default DefaultImageTidbit;
