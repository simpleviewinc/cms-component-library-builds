import type { ListingCategoryMap } from '../../../types/LEO/LEOSharedTypes';
import type { CategoryMap } from '../../../types/data-types';
import type { LEODetailLayoutProps } from '../layout/LEODetailLayout/LEODetailLayout';

export type LEODetailVariantType = {
  /**
   * An object with category IDs grouped into macro-categories for non leo slide types.
   */
  nonLEOListingCategoryMap?: CategoryMap;
  /**
   * An object with category IDs grouped into macro-categories for leo slide types.
   */
  listingsCategoryMap: ListingCategoryMap;
}  & Omit<LEODetailLayoutProps, 'leoType'>;