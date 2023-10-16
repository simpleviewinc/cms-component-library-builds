/* eslint-disable react/function-component-definition */
/* eslint-disable react/display-name */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LightboxVideo from './LightboxVideo';
import { VideoProps } from '../Video';

expect.extend(toHaveNoViolations);

const mockComponent = jest.fn();

jest.mock('../Video', () => (props: VideoProps) => {
	mockComponent(props);
	return (
		<pre>
			<code>{JSON.stringify(props, null, '\n')}</code>
		</pre>
	);
});

describe('LightboxVideo', () => {
	it('renders a caption', () => {
		const testCaption = 'Test caption';

		render(
			<LightboxVideo
				source=''
				caption={testCaption}
				isOpen
			/>,
		);

		const renderedCaption = screen.getByText(testCaption);
		expect(renderedCaption).toBeDefined();
	});

	it('adds a className', () => {
		const testClassName = 'test-class-name';
		const testId = 'class-test';

		render(
			<LightboxVideo
				source=''
				className={testClassName}
				isOpen
				data-testid={testId}
			/>,
		);

		const root = screen.getByTestId(testId);
		expect(root).toHaveClass(testClassName);
	});

	it('passes the source prop to the Video component', () => {
		const testSource = 'https://youtu.be/UYvYYGDJ8Ko';
		render(
			<LightboxVideo
				source={testSource}
				isOpen
			/>,
		);

		expect(mockComponent).toHaveBeenCalledWith(
			expect.objectContaining({
				source: testSource,
			}),
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LightboxVideo
				source=''
				isOpen
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
