import { CategoryMap, IdType, VariantTypes } from '../../types/data-types';
interface GetComponentVariantParams {
    type: Exclude<VariantTypes, keyof CategoryMap> | 'listing';
    listingsCategoryMap: CategoryMap;
    primaryCategory?: IdType;
}
declare function getComponentVariant({ type, listingsCategoryMap, primaryCategory, }: GetComponentVariantParams): VariantTypes;
export default getComponentVariant;
