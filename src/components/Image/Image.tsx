import React, {
	ImgHTMLAttributes,
	useState,
	useEffect,
	useRef,
} from 'react';
import { getClasses } from '../../lib/componentLib';
import { ImageType, SVComponentWithRef } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Image.module.css';

export type ImageProps = ImageType &
	SVComponentWithRef<'picture'> &
	ImgHTMLAttributes<HTMLImageElement>;

/**
 * The Image component outputs a responsive `<picture>` tag with image sources for each provided breakpoint
 */
const Image = ({
	id,
	sources,
	defaultSource,
	altText = '',
	className = '',
	loading = 'lazy',
	dimensions = 'auto',
	ref,
	...props
}: ImageProps) => {
	if (!id) {
		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.error('Image component requires an `id` prop');
		}
	}

	const [imageLoaded, setImageLoaded] = useState(false);
	const imgRef = useRef<HTMLImageElement>(null);

	useEffect(() => {
		// Check if the image is already cached/loaded when component mounts
		if (imgRef.current?.complete) {
			setImageLoaded(true);
		}
	}, [defaultSource.url]);

	const classes = getClasses({
		classes: [
			'image',
			`dimensions-${dimensions}`,
			imageLoaded ? 'loaded' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const Img = 'img' as React.ElementType<
		React.HtmlHTMLAttributes<HTMLImageElement> & {
			fetchPriority: 'low' | 'high' | 'auto';
		}
	>;

	return (
		<ErrorBoundary name='Image'>
			<picture ref={ref}>
				{!!sources &&
					!!sources.length &&
					sources.map((source) => {
						return (
							<source
								key={source.url}
								srcSet={source.url}
								media={
									source.minScreenWidth
										? `screen and (min-width: ${source.minScreenWidth})`
										: undefined
								}
								type={`image/${source.type}`}
							/>
						);
					})}

				<Img
					ref={imgRef}
					className={classes}
					src={defaultSource.url}
					alt={altText}
					loading={loading}
					fetchPriority={loading === 'lazy' ? 'low' : 'high'}
					width={defaultSource.width || undefined}
					height={defaultSource.height || undefined}
					onLoad={() => setImageLoaded(true)}
					{...props}
				/>
			</picture>
		</ErrorBoundary>
	);
};

export default Image;
