import { lazy } from 'react';
const carouselComponentMap = {
    card: lazy(() => import('../Card')),
    cover: lazy(() => import('../Cover')),
    tidbit: lazy(() => import('../Tidbit')),
    tile: lazy(() => import('../Tile')),
    iconTile: lazy(() => import('../IconTile')),
    postcard: lazy(() => import('../Postcard')),
    imageTidbit: lazy(() => import('../ImageTidbit')),
    iconTidbit: lazy(() => import('../IconTidbit')),
    dateTidbit: lazy(() => import('../DateTidbit')),
};
export default carouselComponentMap;
