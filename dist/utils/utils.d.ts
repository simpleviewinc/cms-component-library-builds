import { DOMAttributes, ComponentProps } from 'react';
import * as DataTypes from '../types/data-types';
import { DangerousHtml, ComponentArgs, ComponentMap, Prettify, WithAnyString } from '../types/shared';
export declare function injectDangerousHtml(children: DangerousHtml): {
    children: string;
} | Pick<DOMAttributes<HTMLElement>, 'dangerouslySetInnerHTML'>;
export declare function dangerousHtmlToText(str: DangerousHtml): string;
export declare function getAssetUrl({ asset, isVideo, }: {
    asset: DataTypes.AssetType;
    isVideo?: boolean;
}): undefined | string;
export declare function componentArgFactory<M extends ComponentMap>(_: M): <D extends object, T extends keyof M = keyof M, G extends (data: D) => WithAnyString<T> = (data: D) => WithAnyString<T>>(args: (data: D) => ComponentArgs<M>, getVariant: G) => {
    createArgs: (data: D) => { [K in keyof M]: Prettify<ComponentProps<M[K]> & {
        type: K;
    }>; }[T];
};
