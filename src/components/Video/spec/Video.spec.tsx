import React from 'react';
import { render, screen } from '@testing-library/react';
import Video from '../Video';

const videos = {
	youtube: 'https://youtu.be/UYvYYGDJ8Ko',
	vimeo: 'https://vimeo.com/715674077',
	mp4: 'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4',
	loop: 'https://vimeo.com/674583355',
};

jest.mock('next/dynamic', () => () => {
	const DynamicComponent = () => (
		<div data-testid='test-video'>Mocked Dynamic Component</div>
	);
	return DynamicComponent;
});

describe('Video', () => {
	it('renders a dynamically loaded video', () => {
		render(<Video source={videos.loop} />);
		const vid = screen.getByTestId('test-video');

		expect(vid).toBeInTheDocument();
	});
});
