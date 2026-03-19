import React from 'react';

type MockReactPlayerProps = React.HTMLAttributes<HTMLDivElement> & {
	url?: string;
	source?: string;
};

// Mock ReactPlayer component
const ReactPlayer = React.forwardRef(
	(props: MockReactPlayerProps, ref: React.Ref<HTMLDivElement>) => {
		const { url, source, ...otherProps } = props;
		return (
			<div
				{...otherProps}
				ref={ref}
				data-mocktype="react-player"
				data-url={url || source}
			/>
		);
	}
) as React.ForwardRefExoticComponent<
	MockReactPlayerProps & React.RefAttributes<HTMLDivElement>
> & {
	canPlay: (url: string) => boolean;
	canEnablePIP: (url: string) => boolean;
	addCustomPlayer: () => void;
	removeCustomPlayers: () => void;
};

ReactPlayer.displayName = 'ReactPlayer';

// Mock canPlay static method
// Returns true for common video URLs
ReactPlayer.canPlay = (url: string) => {
	if (!url) return false;

	// Check for common video platforms and formats
	const patterns = [
		/youtube\.com|youtu\.be/i,
		/vimeo\.com/i,
		/\.(mp4|webm|ogg|mov)(\?|$)/i,
		/facebook\.com.*\/videos\//i,
		/twitch\.tv/i,
		/soundcloud\.com/i,
		/streamable\.com/i,
		/wistia\.com/i,
		/dailymotion\.com/i,
	];

	return patterns.some((pattern) => pattern.test(url));
};

// Mock canEnablePIP static method
ReactPlayer.canEnablePIP = (url: string) => {
	return /\.(mp4|webm)(\?|$)/i.test(url);
};

// Mock addCustomPlayer static method
ReactPlayer.addCustomPlayer = () => {};

// Mock removeCustomPlayers static method
ReactPlayer.removeCustomPlayers = () => {};

export default ReactPlayer;
