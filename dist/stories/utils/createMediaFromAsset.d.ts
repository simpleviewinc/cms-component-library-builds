import { AssetType } from '../../types/data-types';
import { MediaType } from '../../types/shared';
type PartialAssetType = Omit<AssetType, 'type' | 'resource_raw'> & {
    type?: AssetType['type'];
    resource_raw?: Partial<AssetType['resource_raw']>;
};
export declare function getImageUrl(asset?: PartialAssetType): string | undefined;
export declare function createMediaFromAsset(asset?: PartialAssetType): MediaType;
export {};
