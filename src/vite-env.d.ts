/// <reference types="vite/client" />

interface ImportMeta {
    readonly env: {
        readonly VITE_LOCAL_TEST: string;
        readonly VITE_USE_MOCK: string;
    };
}

interface Window {
    __env: {
        NAME: string;
        TITLE: string;
        UAM_LOGIN_URL: string;
        VITE_APP_SSO_BASE_URL: string;
        VITE_APP_BASE_URL: string;
        VITE_APP_API: string;
        VITE_MAX_REQUEST_NUMBER: number;
        [key: string]: string;
    };
}

declare const __VERSION__: string;

declare const __DATE__: string;
