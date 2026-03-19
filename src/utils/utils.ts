import { DOMAttributes, ComponentProps } from 'react';
import * as DataTypes from '../types/data-types';
import { stripHtml } from '../lib/stringLib';
import {
	DangerousHtml,
	ComponentArgs,
	ComponentMap,
	Prettify,
	WithAnyString,
} from '../types/shared';

export function injectDangerousHtml(
	children: DangerousHtml,
):
	| { children: string }
	| Pick<DOMAttributes<HTMLElement>, 'dangerouslySetInnerHTML'> {
	if (typeof children === 'string') {
		return { children };
	}

	return { dangerouslySetInnerHTML: children };
}

export function dangerousHtmlToText(str: DangerousHtml): string {
	if (typeof str === 'string') {
		return str;
	}

	const { __html: html } = str || {};

	if (typeof html !== 'string') {
		return '';
	}

	return stripHtml(html);
}

export function getAssetUrl({
	asset,
	isVideo,
}: {
	asset: DataTypes.AssetType;
	isVideo?: boolean;
}): undefined | string {
	return isVideo
		? asset.videourl ||
				asset.thumbnail ||
				asset.resource_raw?.secure_url ||
				asset.resource_raw?.url
		: asset?.thumbnail ||
				asset?.resource_raw?.secure_url ||
				asset?.resource_raw?.url;
}

export function componentArgFactory<M extends ComponentMap>(_: M) {
	return <
		D extends object,
		T extends keyof M = keyof M,
		G extends (data: D) => WithAnyString<T> = (
			data: D,
		) => WithAnyString<T>,
	>(
		args: (data: D) => ComponentArgs<M>,
		getVariant: G,
	): {
		createArgs: (data: D) => {
			[K in keyof M]: Prettify<
				ComponentProps<M[K]> & { type: K }
			>;
		}[T];
	} => {
		return {
			createArgs: (data: D) => {
				const type = getVariant(data);
				const resolvedArgs = args(data);

				return {
					...((type as PropertyKey) in resolvedArgs
						? resolvedArgs[type]
						: resolvedArgs.default),
					type,
				};
			},
		};
	};
}
