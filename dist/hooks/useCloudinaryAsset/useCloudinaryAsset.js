import { Cloudinary } from '@cloudinary/url-gen';
import { fill } from '@cloudinary/url-gen/actions/resize';
import { xyCenter } from '@cloudinary/url-gen/qualifiers/gravity';
function prepareSrc({ gravity, assetIsURL, image, size, format, }) {
    let src;
    if (gravity) {
        src = image.resize(fill()
            .width(size.width)
            .height(Math.round(size.width / size.aspect))
            .gravity(xyCenter())
            .x(gravity.x)
            .y(gravity.y));
    }
    else {
        src = image.resize(fill()
            .width(size.width)
            .height(Math.round(size.width / size.aspect)));
    }
    src = src.format(format).quality(size.quality || 65);
    src = (assetIsURL ? src.setDeliveryType('fetch') : src).toURL();
    return src;
}
export function generateSources({ asset, defaultSize, sizes, defaultFormat = 'jpg', formats = ['avif', 'webp', 'jpg'], cloudName = 'simpleview', gravity, }) {
    const cloudinary = new Cloudinary({
        cloud: {
            cloudName,
        },
        url: { analytics: false },
    });
    const assetIsURL = asset.includes('http');
    const image = cloudinary.image(asset);
    const sources = [];
    formats.forEach((format) => {
        sizes === null || sizes === void 0 ? void 0 : sizes.forEach((size) => {
            sources.push({
                url: prepareSrc({
                    assetIsURL,
                    image,
                    size,
                    format,
                    gravity,
                }),
                type: format,
                minScreenWidth: size.minScreenWidth,
                width: size.width,
                height: Math.round(size.width / size.aspect),
            });
        });
        sources.push({
            url: prepareSrc({
                assetIsURL,
                image,
                size: defaultSize,
                format,
                gravity,
            }),
            type: format,
            width: defaultSize.width,
            height: Math.round(defaultSize.width / defaultSize.aspect),
        });
    });
    return {
        defaultSource: {
            url: prepareSrc({
                assetIsURL,
                image,
                size: defaultSize,
                format: defaultFormat,
                gravity,
            }),
            width: defaultSize.width,
            height: Math.round(defaultSize.width / defaultSize.aspect),
        },
        sources,
    };
}
export default function useCloudinaryAsset() {
    return {
        generateSources,
    };
}
