import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ReactPlayer from 'react-player/lazy';
import VideoPlayer from '../VideoPlayer';

expect.extend(toHaveNoViolations);

const videos = {
	youtube: 'https://youtu.be/UYvYYGDJ8Ko',
	vimeo: 'https://vimeo.com/715674077',
	mp4: 'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4',
	loop: 'https://vimeo.com/674583355',
};

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

// Replace react-player/lazy with react-player
// Fix Segmentation Fault when using 'react-player/lazy' in tests
// Learn more: https://github.com/cookpete/react-player/issues/1391
jest.mock('react-player/lazy', () => {
	return jest.requireActual('react-player');
});

describe('VideoPlayer', () => {
	it('renders a vertical video', async () => {
		render(
			<VideoPlayer
				source={videos.loop}
				vertical
				data-testid='test-video'
			/>,
		);
		const vid = await screen.findByTestId('test-video');
		if (vid) expect(vid).toHaveClass('vertical');
	});

	it('can play a YouTube video', () => {
		expect(ReactPlayer.canPlay(videos.youtube)).toBeTruthy();
	});

	it('can play a Vimeo video', () => {
		expect(ReactPlayer.canPlay(videos.vimeo)).toBeTruthy();
	});

	it('can play an MP4', () => {
		expect(ReactPlayer.canPlay(videos.mp4)).toBeTruthy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<VideoPlayer
				source={videos.loop}
				vertical
				data-testid='test-video'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
