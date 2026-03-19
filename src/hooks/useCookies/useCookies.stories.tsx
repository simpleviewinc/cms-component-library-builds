import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import type { CookieType } from './useCookies';
import useCookies from './useCookies';
import { Button, Text } from '../../components';

type CookieComponentProps = {
	cookieName: CookieType['name'];
	cookieValue: CookieType['value'];
	cookieMaxAge?: CookieType['max-age'];
	cookieDomain?: CookieType['domain'];
	cookiePath?: CookieType['path'];
	cookieSameSite?: CookieType['sameSite'];
	cookieSecure?: CookieType['secure'];
};

const CookieComponent: React.FC<CookieComponentProps> = ({
	cookieName = 'testCookie',
	cookieValue = 'Test_cookie_for_Storybook_purposes',
	cookieMaxAge = 3600,
	...otherArgs
}) => {
	const { getCookies, getCookie, setCookie, removeCookie } =
		useCookies();

	const [cookies, setCookies] = useState<{ [key: string]: string }>(
		getCookies(),
	);
	const [testCookie, setTestCookie] = useState<string | undefined>(
		'',
	);

	const handleSetCookie = () => {
		setCookie({
			name: cookieName,
			value: cookieValue,
			'max-age': cookieMaxAge,
			...otherArgs,
		});
	};

	const handleGetCookies = () => {
		setCookies(getCookies());
	};

	const handleGetCookie = () => {
		setTestCookie(getCookie(cookieName));
	};

	const handleRemoveCookie = (name: string) => {
		removeCookie(name);
		setCookies(getCookies());
	};

	return (
		<div
			style={{
				display: 'flex',
				gap: '1rem',
				flexDirection: 'column',
				justifyContent: 'space-between',
			}}
		>
			<ul
				style={{
					display: 'flex',
					gap: '0.25rem',
					flexDirection: 'column',
				}}
			>
				<Text as='li'>
					Use the below `Set Cookie` button using the props
					defined in the Storybook controls.
				</Text>
				<Text as='li'>
					Click the `Get All Cookies` button in the `All
					Cookies` section to see all cookies.
				</Text>
				<Text as='li'>
					Click the `Get Test Cookie` button to retrieve the
					value for the cookie matching the `cookieName` in
					the Storybook control.
				</Text>
				<Text as='li'>
					Cookies should persist even if browser is reloaded.
				</Text>
				<Text as='li'>
					Cookies can be removed by clicking the button next
					to each cookie. The `All Cookies` list will auto
					update when the cookie is removed.
				</Text>
				<Text as='li'>
					The steps at the bottom of the page can be used to
					manually the test the cookies in the browser.
				</Text>
			</ul>
			<div
				style={{
					display: 'flex',
					gap: '1rem',
					marginBlock: '0.5rem 1.5rem',
				}}
			>
				<Button
					size='xlarge'
					onClick={handleSetCookie}
				>
					Set Cookie
				</Button>
			</div>
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '1rem',
					minHeight: '20rem',
				}}
			>
				<span style={{ marginBlock: '2rem' }}>
					<span
						style={{
							display: 'flex',
							gap: '1rem',
							marginBottom: '0.5rem',
						}}
					>
						<h6>Test Cookie:</h6>
						<Button
							size='small'
							onClick={handleGetCookie}
						>
							Get Test Cookie
						</Button>
					</span>
					<span style={{ paddingInlineStart: '1.5rem' }}>
						{testCookie}
					</span>
				</span>
				<span>
					<span
						style={{
							display: 'flex',
							gap: '1rem',
							marginBottom: '0.5rem',
						}}
					>
						<h6>
							All Cookies (list will auto update when
							cookies are removed):
						</h6>
						<Button
							size='small'
							onClick={handleGetCookies}
						>
							Get All Cookies
						</Button>
					</span>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							gap: '1rem',
							paddingInlineStart: '1.5rem',
						}}
					>
						{Object.entries(cookies).map(
							([name, value]) => {
								if (
									name !== undefined &&
									value !== undefined
								) {
									return (
										<div
											key={name}
											style={{
												display: 'flex',
												alignItems: 'center',
												gap: '1rem',
											}}
										>
											<span>
												{name}: {value}
											</span>
											<Button
												size='small'
												variant='secondary'
												onClick={() =>
													handleRemoveCookie(
														name,
													)
												}
											>
												Remove Cookie
											</Button>
										</div>
									);
								}
								return null;
							},
						)}
					</div>
				</span>
			</div>
			<Text as='div'>
				<h6>To view cookies in browser:</h6>
				<ol>
					<li>Open devTools by inspecting page</li>
					<li>
						In Chrome, navigate to the `Application` tab in
						devtools. In Firefox, navigate to the `Storage`
						tab.
					</li>
					<li>
						In the tab&apos;s right hand column, expand the
						`Cookies` field.
					</li>
					<li>
						All cookies can be viewed here. They can be
						inspected and / or removed.
					</li>
				</ol>
			</Text>
		</div>
	);
};

export default {
	title: 'Hooks/Use Cookies',
	component: CookieComponent,
} as Meta<typeof CookieComponent>;

const Template: StoryFn<typeof CookieComponent> = (args) => (
	<CookieComponent {...args} />
);

export const Default = Template.bind({});
Default.args = {
	cookieName: 'testValue',
	cookieValue: 'Test_cookie_for_Storybook_purposes',
	cookieMaxAge: 3600,
	cookiePath: '/',
};
