export type CookieType = {
	name: string;
	value: string;
	path?: string;
	domain?: string;
	'max-age'?: number;
	sameSite?: string;
	secure?: boolean;
};

export type CookiesType = {
	[key: string]: string;
};

const useCookies = () => {
	const getCookies = (): CookiesType => {
		const allCookies = document.cookie.split('; ');
		const result = allCookies.reduce(
			(prev: CookiesType, curr: string) => {
				const [key, value] = curr.split('='); // cookie name is before the '=' and value is after
				return { ...prev, [key]: value };
			},
			{},
		);

		return result;
	};

	const getCookie = (name: string): string | undefined => {
		const allCookies = getCookies();
		return allCookies[name];
	};

	const setCookie = (args: CookieType): void => {
		const terms: { [key: string]: string | number | boolean } = {};
		terms[args.name] = encodeURIComponent(args.value);

		(
			['path', 'domain', 'max-age', 'sameSite'] as Array<
				keyof CookieType
			>
		).forEach((val) => {
			const argsVal = args[val];
			if (argsVal !== undefined) {
				terms[val] = argsVal;
			}
		});

		let cookieString = '';
		Object.entries(terms).forEach(([key, value]) => {
			cookieString += `${key}=${value}; `;
		});

		(['secure'] as Array<keyof CookieType>).forEach((val) => {
			if (args[val] === true) {
				cookieString += `${val}; `;
			}
		});

		document.cookie = cookieString;
	};

	const removeCookie = (name: string): void => {
		document.cookie = `${name}=; max-age=0;`;
	};

	return {
		getCookies,
		getCookie,
		setCookie,
		removeCookie,
	};
};

export default useCookies;
