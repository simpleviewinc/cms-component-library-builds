import React from 'react';
import { SVComponentWithRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type TidbitLayoutTemplateProps = Pick<SVSharedCollectionTypeBase, 'title' | 'link' | 'heading' | 'description' | 'teaser'> & {
    /**
     * Sets the meta text above the title. This can be text or a component.
     */
    metaTextTitle?: React.ReactNode;
    /**
     * Sets the meta text below the title. This can be text or a component.
     */
    metaTextBody?: React.ReactNode;
} & SVComponentWithRef<'article'>;
declare const TidbitLayoutTemplate: ({ link, title, description, teaser, heading, metaTextTitle, metaTextBody, className, ref, ...otherProps }: TidbitLayoutTemplateProps) => React.JSX.Element;
export default TidbitLayoutTemplate;
