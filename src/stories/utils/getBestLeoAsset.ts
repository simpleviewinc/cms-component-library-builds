import { LightboxMediaContent } from '../../components/LightboxMedia/LightboxMedia';
import { ImageType } from '../../types/shared';

export function getBestLeoAsset({
	sliderMedia,
	asset,
}: {
	sliderMedia?: LightboxMediaContent;
	asset?: ImageType;
}): ImageType | undefined {
	if (asset) {
		return asset;
	}

	if (!sliderMedia || !('kind' in sliderMedia)) {
		return undefined;
	}

	if (sliderMedia.kind === 'image') {
		const { kind: _kind, ...imageProps } = sliderMedia;
		return imageProps;
	}

	if (sliderMedia.kind !== 'slider') {
		return undefined;
	}

	const firstSliderAsset = sliderMedia.items.find(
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
