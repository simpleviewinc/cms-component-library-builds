import { AssetType } from '../../types/data-types';
import { MediaType } from '../../types/shared';

type PartialAssetType = Omit<AssetType, 'type' | 'resource_raw'> & {
	type?: AssetType['type'];
	resource_raw?: Partial<AssetType['resource_raw']>;
};

const defaultAsset = {
	_id: '',
	resource_raw: { secure_url: '', url: '' },
};

export function getImageUrl(asset: PartialAssetType = defaultAsset) {
	return (
		asset.thumbnail ||
		asset.resource_raw?.secure_url ||
		asset.resource_raw?.url
	);
}

export function createMediaFromAsset(
	asset: PartialAssetType = defaultAsset,
): MediaType {
	const { _id: id, videourl } = asset;
	const altText = asset.altText || asset.alt_text;

	if (videourl) {
		return {
			type: 'video',
			id,
			altText,
			defaultSource: {
				url: videourl,
			},
			coverImage: {
				id: `${id}-cover`,
				defaultSource: {
					url: getImageUrl(asset),
				},
			},
		};
	}

	const url = getImageUrl(asset);

	return {
		type: 'image',
		id,
		altText,
		defaultSource: {
			url,
		},
		sources: [
			{
				url,
			},
		],
	};
}
