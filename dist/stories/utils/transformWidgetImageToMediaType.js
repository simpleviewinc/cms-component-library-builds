import { generateSources, } from '../../hooks/useCloudinaryAsset/useCloudinaryAsset';
/**
 * Transforms a WidgetImageType into MediaType with specified aspect ratio
 * and responsive sizes for Cloudinary image delivery
 *
 * @param data - The WidgetImageType asset from the CMS
 * @param aspectRatio - Tuple [width, height] for the desired aspect ratio. Default: [3, 2]
 * @param sizes - Optional array of responsive size configurations
 * @returns MediaType with sources for responsive images
 */
export default function transformWidgetImageToMediaType(data, aspectRatio = [3, 2], sizes) {
    const aspect = aspectRatio[0] / aspectRatio[1];
    const generateSourcesArgs = {
        asset: data.resource_raw.public_id ||
            data.resource_raw.secure_url ||
            '',
        defaultSize: {
            width: 600,
            aspect,
        },
        sizes: sizes !== null && sizes !== void 0 ? sizes : [
            {
                minScreenWidth: '1000px',
                width: 1400,
                aspect,
            },
            {
                minScreenWidth: '600px',
                width: 1000,
                aspect,
            },
        ],
        defaultFormat: data.resource_raw.format || 'jpg',
        gravity: data.focal_point,
    };
    const { defaultSource, sources } = generateSources(generateSourcesArgs);
    return {
        type: 'image',
        id: data._id,
        altText: data.alt_text,
        defaultSource,
        sources,
        credit: data.credits,
        caption: undefined,
    };
}
