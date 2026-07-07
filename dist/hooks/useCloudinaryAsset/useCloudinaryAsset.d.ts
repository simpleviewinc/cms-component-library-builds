import { type ImageType } from '../../types/shared';
export type GenerateSourcesProps = {
    asset: string;
    defaultSize: {
        width: number;
        aspect: number;
        quality?: number;
    };
    sizes?: {
        minScreenWidth?: string;
        width: number;
        aspect: number;
        quality?: number;
    }[];
    cloudName?: string;
    defaultFormat?: 'avif' | 'webp' | 'jpg' | 'png' | 'gif';
    formats?: Array<'avif' | 'webp' | 'jpg' | 'png' | 'gif'>;
    gravity?: {
        x: number;
        y: number;
    } | undefined;
};
export declare function generateSources({ asset, defaultSize, sizes, defaultFormat, formats, cloudName, gravity, }: GenerateSourcesProps): {
    defaultSource: ImageType['defaultSource'];
    sources: ImageType['sources'];
};
export default function useCloudinaryAsset(): {
    generateSources: typeof generateSources;
};
