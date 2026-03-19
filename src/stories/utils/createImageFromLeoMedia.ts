import { generateSources } from '../../hooks';
import { LEOMediaType } from '../../types/LEO/LEOSharedTypes';
import { ImageType } from '../../types/shared';

export default function createImageFromLeoMedia(
	media: LEOMediaType,
	providedGenerateSourcesParams: Partial<
		Parameters<typeof generateSources>[0]
	> = {},
): ImageType {
	const generateSourcesParams: Parameters<typeof generateSources>[0] =
		{
			asset: media.mediaurl || '',
			defaultSize: {
				width: 768,
				aspect: 332 / 230,
			},
			sizes: [
				{
					minScreenWidth: '1024px',
					width: 2160,
					aspect: 332 / 230,
				},
				{
					minScreenWidth: '768px',
					width: 1024,
					aspect: 332 / 230,
				},
			],
			defaultFormat: 'jpg',
			formats: ['avif', 'webp', 'jpg'],
			gravity: { x: 1100, y: 600 },
			...providedGenerateSourcesParams,
		};

	return {
		id: String(media.mediaid),
		altText: media.mediadesc,
		...generateSources(generateSourcesParams),
	};
}
