import { MediaType } from '../../types/shared';
import WidgetImageType from '../../types/Widgets/ImageType';
import { GenerateSourcesProps } from '../../hooks/useCloudinaryAsset/useCloudinaryAsset';
/**
 * Transforms a WidgetImageType into MediaType with specified aspect ratio
 * and responsive sizes for Cloudinary image delivery
 *
 * @param data - The WidgetImageType asset from the CMS
 * @param aspectRatio - Tuple [width, height] for the desired aspect ratio. Default: [3, 2]
 * @param sizes - Optional array of responsive size configurations
 * @returns MediaType with sources for responsive images
 */
export default function transformWidgetImageToMediaType(data: WidgetImageType, aspectRatio?: [number, number], sizes?: GenerateSourcesProps['sizes']): MediaType;
