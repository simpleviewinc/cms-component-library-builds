import { LightboxMediaProps } from '../../components/LightboxMedia/LightboxMedia';
import { ImageType } from '../../types/shared';

export function getBestLeoAsset({
	sliderMedia,
	asset,
}: {
	sliderMedia?: LightboxMediaProps['media'];
	asset?: ImageType;
}): ImageType | undefined {
	const sliderMediaItems =
		sliderMedia && 'items' in sliderMedia ? sliderMedia.items : [];

	if (asset) {
		return asset;
	}

	const firstSliderAsset = sliderMediaItems.find(
		(item) => item.type === 'image',
	);

	if (!firstSliderAsset) {
		return undefined;
	}

	return {
		id: firstSliderAsset._id,
		defaultSource: {
			url:
				firstSliderAsset.defaultImage ||
				firstSliderAsset.source,
		},
		caption: firstSliderAsset.caption,
		credit: firstSliderAsset.credit,
	};
}
