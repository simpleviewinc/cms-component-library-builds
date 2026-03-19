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
		if (typeof window === 'undefined') {
			return {};
		}

		const allCookies = document.cookie
			? document.cookie.split('; ')
			: [];
		const result = allCookies.reduce(
			(prev: CookiesType, curr: string) => {
				const [key, value] = curr.split('=');
				return { ...prev, [key]: value };
			},
			{},
		);

		return result;
	};

	const getCookie = (name: string): string | undefined => {
		if (typeof window === 'undefined') {
			return undefined;
		}
		const allCookies = getCookies();
		return allCookies[name];
	};

	const setCookie = (args: CookieType): void => {
		if (typeof window === 'undefined') {
			return;
		}

		const terms: { [key: string]: string | number | boolean } = {};
		terms[args.name] = encodeURIComponent(args.value);

		(
			['path', 'domain', 'max-age', 'sameSite'] as Array<
				keyof CookieType
			>
		).forEach((val) => {
			const argsVal = args[val];
			if (argsVal !== undefined) {
				terms[String(val)] = argsVal;
			}
		});

		let cookieString = '';
		Object.entries(terms).forEach(([key, value]) => {
			cookieString += `${key}=${value}; `;
		});

		(['secure'] as Array<keyof CookieType>).forEach((val) => {
			if (args[val] === true) {
				cookieString += `${String(val)}; `;
			}
		});

		document.cookie = cookieString;
	};

	const removeCookie = (name: string): void => {
		if (
			typeof window === 'undefined' ||
			typeof document === 'undefined'
		) {
			return;
		}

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
