import { generateSources } from '../../hooks';
import { LEOMediaType } from '../../types/LEO/LEOSharedTypes';
import { ImageType } from '../../types/shared';
export default function createImageFromLeoMedia(media: LEOMediaType, providedGenerateSourcesParams?: Partial<Parameters<typeof generateSources>[0]>): ImageType;
