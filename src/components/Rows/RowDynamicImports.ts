import { lazy } from 'react';
import { componentTypeArray } from './Rows';

const loadRowComponent = (type: typeof componentTypeArray[number]) => {
  switch (type) {
    case 'card':
      return lazy(() => import('../Card'));
    case 'cover':
      return lazy(() => import('../Cover'));
    case 'tidbit':
      return lazy(() => import('../Tidbit'));
    case 'tile':
      return lazy(() => import('../Tile'));
    case 'iconTile':
      return lazy(() => import('../IconTile'));
    case 'postcard':
      return lazy(() => import('../Postcard'));
    case 'imageTidbit':
      return lazy(() => import('../ImageTidbit'));
    case 'iconTidbit':
      return lazy(() => import('../IconTidbit'));
    case 'dateTidbit':
      return lazy(() => import('../DateTidbit'));
    default:
      return null;
  }
};
export default loadRowComponent;
