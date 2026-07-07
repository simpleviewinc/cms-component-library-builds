import React from 'react';
import { SVComponentWithChildrenAndRef, SVSharedCollectionTypeBase } from '../../../types/shared';
export type LEOMapButtonProps = {
    onViewOnMapClick: (id: SVSharedCollectionTypeBase['id']) => void;
    id: SVSharedCollectionTypeBase['id'];
    title?: string;
} & SVComponentWithChildrenAndRef<'button'>;
declare const LEOSlideMapButton: ({ onViewOnMapClick, id, className, title, ...args }: LEOMapButtonProps) => React.JSX.Element;
export default LEOSlideMapButton;
