import React from 'react';
import { SVComponent, SVSharedCollectionTypeBase } from '../../../types/shared';
type LEOSlideBulletItemsProps = Required<Pick<SVSharedCollectionTypeBase, 'bulletItems'>> & SVComponent;
declare const LEOSlideBulletItems: ({ className, bulletItems, }: LEOSlideBulletItemsProps) => React.JSX.Element | null;
export default LEOSlideBulletItems;
