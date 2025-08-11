import { Result } from '@/types/api';
import { message } from 'antd';
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { getApiPath, handleFileDownload } from './axiosAction';

const { VITE_APP_BASE_URL, VITE_APP_API } = window.__env;


const API = VITE_APP_API;


// 创建一个 axios 实例
export const axiosInstance = axios.create({
    baseURL: VITE_APP_BASE_URL,
    timeout: 50000,
    headers: { 'Content-Type': 'application/json;charset=utf-8' },
});

// 请求拦截
axiosInstance.interceptors.request.use(
    (config: any) => {
        return config
    },
    (error: any) => Promise.reject(error),
);

// 响应拦截
axiosInstance.interceptors.response.use(
    async (res: AxiosResponse<any, any>): Promise<AxiosResponse<any, any>> => {
        try {
            const { status, statusText } = res;

            // 业务请求成功
            if (status === 200) {
                return res;
            }
            return Promise.reject(new Error(statusText || '请求出错，请稍候重试'));
        } catch (e) {
            throw e;
        }
    },
    (error: AxiosError<any>) => {

        const { status, message: http_message, response } = error || {};
        const errMsg = response?.data?.msg || http_message || '操作失败,系统异常!';
        const statusCode = typeof status === 'number' ? status : 0;

        // 客户端错误
        if ([400, 401, 403, 404].includes(statusCode)) {
            message.error(errMsg || '登录失效，请重新登录');
        }
        // 服务端错误
        else if ([500, 503].includes(statusCode)) {
            message.error(errMsg || '服务端错误，请稍后重试');
            throw new Error(errMsg || '服务端错误，请稍后重试');
        }
        // 其他错误
        else if (statusCode !== 200) {
            message.error(errMsg || '网络异常，请稍后重试');
        }

        return Promise.reject(error);
    },
);

class APIClient {
    public async request<T = any>(config: AxiosRequestConfig): Promise<T> {
        try {
            const processedConfig = {
                ...config,
                url: config.url && API ? getApiPath(config.url, API) : config.url,
            };
            const res = await axiosInstance.request<any, AxiosResponse<Result>>(processedConfig);
            return res.data as T;
        } catch (error) {
            return Promise.reject(error);
        }
    }

    get<T = any>(config: AxiosRequestConfig): Promise<T> {
        return this.request<T>({ ...config, method: 'GET' });
    }

    post<T = any>(config: AxiosRequestConfig): Promise<T> {
        return this.request<T>({ ...config, method: 'POST' });
    }

    put<T = any>(config: AxiosRequestConfig): Promise<T> {
        return this.request<T>({ ...config, method: 'PUT' });
    }

    delete<T = any>(config: AxiosRequestConfig): Promise<T> {
        return this.request<T>({ ...config, method: 'DELETE' });
    }

    downExcle(config: AxiosRequestConfig & { fileName: string }) {
        this.request({ ...config, method: 'GET', responseType: 'blob' })
            .then((res: Blob) => {
                const blob = new Blob([res], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });
                handleFileDownload(blob, config.fileName);
            })
            .catch(error => {
                throw new Error('下载失败:' + (error as string));
            });
    }
}

export const apiClient = new APIClient();
