/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import PopupCallout from './PopupCallout';
import type { LinkAsset } from '../Link';
import type { ImageType } from '../Image';

expect.extend(toHaveNoViolations);
const cookieInfo = {
	name: 'special-alert',
	value: 'true',
	path: '/',
	'max-age': 60 * 60 * 24 * 30, // 30 days
};
const title = 'This is a title';
const description = 'This is a description';
const image:ImageType = {
		id: '138_3_10613',
		sources: [
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'webp',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_284,q_65,w_503,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				minScreenWidth: '600px',
				imageFormat: 'jpg',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				imageFormat: 'avif',
			},
			{
				imageUrl:
					'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
				imageFormat: 'webp',
			},
		],
		defaultSource: {
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_162,q_65,w_286,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			width: 286,
			height: 162,
		},
		altText: 'SC Pride',
		loading: 'eager',
	};
const buttonLink:LinkAsset = {
  url: 'http://simpleviewinc.com/subscribe',
  target: '_blank',
};

describe('PopupCallout', () => {
  beforeEach(() => {
		// Clear all cookies before each test
		document.cookie.split(';').forEach((cookie) => {
			const equalPosition = cookie.indexOf('='); // cookie name preceeds equal sign
			const name =
				equalPosition > -1
					? cookie.slice(0, equalPosition)
					: cookie;
			document.cookie = `${name}=;max-age=0`;
		});
  });

  it('should show a popup callout', async () => {
		render(
			<PopupCallout
				cookieProps={cookieInfo}
				delayTime={0}
        data-testid='popup-test'
			/>,
		);

    const popup = await screen.findByTestId('popup-test');
		expect(popup).toBeInTheDocument();
	});

  it('should show a title, image, description, and link', async() => {
		render(
			<PopupCallout
				cookieProps={cookieInfo}
				delayTime={0}
        data-testid='popup-test'
        title={title}
        description={description}
        buttonLink={buttonLink}
        buttonText='buttonText'
        image={image}
			/>,
		);

    const titleText = await screen.findByText(title);
    const descriptionText = await screen.findByText(description);
    const linkText = await screen.findByLabelText('buttonText');
    const imageAlt = await screen.findByAltText(`${image.altText}`);

    expect(titleText).toBeInTheDocument();
    expect(descriptionText).toBeInTheDocument();
    expect(linkText).toBeInTheDocument();
    expect(imageAlt).toBeInTheDocument();
	});

  it('should show a form input and submit button', async() => {
		render(
			<PopupCallout
				cookieProps={cookieInfo}
				delayTime={0}
        data-testid='popup-test'
        buttonText='buttonText'
        onSubmit={()=>{}}
        formFields={[
          {
            label: 'Test Input',
            name: 'test-input'
          }
        ]}
			/>,
		);

    const buttonText = await screen.findByLabelText('buttonText');
    const inputField = await screen.findByLabelText('Test Input');

    expect(buttonText).toBeInTheDocument();
    expect(inputField).toBeInTheDocument();
	});

  it('should hide popup when window closed', async() => {
    const user = userEvent.setup();
		render(
			<PopupCallout
				cookieProps={cookieInfo}
				delayTime={0}
				data-testid='popup-test'
				title={title}
				description={description}
				buttonLink={buttonLink}
				buttonText='buttonText'
			/>,
		);
    const popup = await screen.findByTestId('popup-test');
    expect(popup).toBeInTheDocument();

    const buttonText = await screen.findByLabelText('buttonText');
    await user.click(buttonText);

    expect(popup).not.toBeInTheDocument();
	});

  it('should not have any testable a11y violations', async () => {
    const { container } = render(
		<PopupCallout
			cookieProps={cookieInfo}
			delayTime={0}
			onSubmit={() => {}}
			formFields={[
				{
					label: 'Test Input',
					name: 'test-input',
				},
			]}
		/>,
	);
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});