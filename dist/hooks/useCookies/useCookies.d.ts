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
declare const useCookies: () => {
    getCookies: () => CookiesType;
    getCookie: (name: string) => string | undefined;
    setCookie: (args: CookieType) => void;
    removeCookie: (name: string) => void;
};
export default useCookies;
