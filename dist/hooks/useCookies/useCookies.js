const useCookies = () => {
    const getCookies = () => {
        if (typeof window === 'undefined') {
            return {};
        }
        const allCookies = document.cookie
            ? document.cookie.split('; ')
            : [];
        const result = allCookies.reduce((prev, curr) => {
            const [key, value] = curr.split('=');
            return { ...prev, [key]: value };
        }, {});
        return result;
    };
    const getCookie = (name) => {
        if (typeof window === 'undefined') {
            return undefined;
        }
        const allCookies = getCookies();
        return allCookies[name];
    };
    const setCookie = (args) => {
        if (typeof window === 'undefined') {
            return;
        }
        const terms = {};
        terms[args.name] = encodeURIComponent(args.value);
        ['path', 'domain', 'max-age', 'sameSite'].forEach((val) => {
            const argsVal = args[val];
            if (argsVal !== undefined) {
                terms[String(val)] = argsVal;
            }
        });
        let cookieString = '';
        Object.entries(terms).forEach(([key, value]) => {
            cookieString += `${key}=${value}; `;
        });
        ['secure'].forEach((val) => {
            if (args[val] === true) {
                cookieString += `${String(val)}; `;
            }
        });
        document.cookie = cookieString;
    };
    const removeCookie = (name) => {
        if (typeof window === 'undefined' ||
            typeof document === 'undefined') {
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
