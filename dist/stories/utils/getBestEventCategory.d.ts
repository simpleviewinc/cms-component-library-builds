import { CategoryType } from '../../types/data-types';
interface GetBestEventCategoryParams {
    primaryCategory?: CategoryType;
    cat?: CategoryType;
    cats?: CategoryType[];
    subcats?: CategoryType[];
}
declare function getBestEventCategory({ primaryCategory, cat, cats, subcats, }: GetBestEventCategoryParams): CategoryType | undefined;
export default getBestEventCategory;
