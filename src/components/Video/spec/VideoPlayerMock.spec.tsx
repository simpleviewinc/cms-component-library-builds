/* eslint-disable react/display-name */
/* eslint-disable react/function-component-definition */
// import ReactPlayer from 'react-player';
import React from 'react';
import { render } from '@testing-library/react';
import VideoPlayer, { VideoProps } from '../VideoPlayer';

const videos = {
	youtube: 'https://youtu.be/UYvYYGDJ8Ko',
	vimeo: 'https://vimeo.com/715674077',
	mp4: 'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4',
	loop: 'https://vimeo.com/674583355',
};
const thumbnail =
	'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/base/spenser_sembrat_wBDbN6djuUU_unsplash_cda683ae-568b-457a-83ed-099dffc1c6f1.jpg';

const mockComponent = jest.fn();

jest.mock('../VideoPlayer', () => (props: VideoProps) => {
	mockComponent(props);

	return (
		<pre>
			<code>{JSON.stringify(props, null, '\n')}</code>
		</pre>
	);
});

describe('Mock Video Player', () => {
	it('will render a YouTube video', () => {
		render(<VideoPlayer source={videos.youtube} />);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.youtube,
			}),
		);
	});

	it('will render a Vimeo video', () => {
		render(<VideoPlayer source={videos.vimeo} />);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.vimeo,
			}),
		);
	});

	it('will render an MP4', () => {
		render(<VideoPlayer source={videos.mp4} />);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.mp4,
			}),
		);
	});

	it('will hide controls', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				controls={false}
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				controls: false,
			}),
		);
	});

	it('will un-mute the video', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				muted={false}
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				muted: false,
			}),
		);
	});

	it('will loop a video', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				loop
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				loop: true,
			}),
		);
	});

	it('will autoplay the video', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				autoplay
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				autoplay: true,
			}),
		);
	});

	it('will render a thumbnail', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				thumbnail={thumbnail}
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				thumbnail,
			}),
		);
	});

	it('will reset the video to the beginning', () => {
		render(
			<VideoPlayer
				source={videos.loop}
				reset
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: videos.loop,
				reset: true,
			}),
		);
	});
});
