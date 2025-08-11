import { Result } from '@/types/api';
import { message } from 'antd';

/**
 * API 路径转换函数
 * **/
export const getApiPath = (path: string, api: string): string => {
    return path.includes('api') ? path.replace(/^\/api\//, `/${api}/`) : `/${api}/${path}`;
};

export const getApiPathbb = (path: string, zz?: RegExp): string => {
    const regExp = zz ? zz : /^(\/)[^/]+/;
    if (path) {
        return path.replace(regExp, 'apiTest/');
    } else {
        return path;
    }
};

export const moreUpload = async <T, P, R>(
    fileList: T[],
    promise: (item: T) => Promise<P>,
    callback: (res: P) => R,
): Promise<R[]> => {
    const requestList = fileList.map(item => promise(item));
    const resList = await Promise.allSettled(requestList);

    const resTask: R[] = [];
    resList.forEach(resData => {
        if (resData.status === 'fulfilled') {
            const res = resData.value;
            // 这里 callback(res) 的返回值类型就是 R
            // resTask 的类型会自动推导为 R[]
            if ((res as any).code === 200) {
                resTask.push(callback(res));
            } else {
                message.error((res as any).msg || '文件储存失败');
            }
        } else {
            message.error('文件上传异常');
        }
    });
    return resTask;
};

/**
 * 下载文件通用处理函数
 */
export const handleFileDownload = (blob: Blob, fileName: string) => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', `${fileName}.xlsx`);
    link.click();
    URL.revokeObjectURL(link.href);
};

/**
 * 全局添加 thenSuccess
 * **/

declare global {
    interface Promise<T> {
        thenSuccess<U>(callback: (data: T extends Result<infer D> ? D : never) => U): Promise<U>;
        thenSuccess(): Promise<T extends Result<infer D> ? D : never>;
    }
}

Promise.prototype.thenSuccess = function (callback?:Function) {
    return this.then((res:any) => {
        const result = res;
        if (result?.code === 200) {  
            if (typeof callback === 'function') {
                return callback(result.data);
            } else {
                return result.data;
            }
        } else {
            message.error(result.message || result.msg || 'then_sus: 请求出错，请稍候重试');
            throw new Error(result.message || result.msg || 'then_sus: 请求出错，请稍候重试');
        }
    });
};

/**
 * 最大请求数量 maxRequestNumber
 * **/
export const limitRequest = (maxRequestNumber: number) => {
    const requestList: Array<(done: () => void) => void> = [];
    let currentIndex = 0;
    const requestTimeouts = new Map<Function, NodeJS.Timeout>();

    const doRequest = () => {
        while (currentIndex < maxRequestNumber && requestList.length) {
            currentIndex++;
            const request = requestList.shift();
            if (request) {
                const done = () => {
                    remove(request);
                };
                const timeout = setTimeout(() => {
                    if (requestTimeouts.has(request)) {
                        console.warn('请求超时，强制释放并发限制');
                        remove(request);
                    }
                }, 60000); // 60秒超时

                requestTimeouts.set(request, timeout);
                request(done);
            }
        }
    };

    const remove = (request: (done: () => void) => void) => {
        currentIndex--;
        if (request && requestTimeouts.has(request)) {
            clearTimeout(requestTimeouts.get(request)!);
            requestTimeouts.delete(request);
        }
        doRequest();
    };

    return {
        add: (request: (done: () => void) => void) => {
            requestList.push(request);
            doRequest();
        },
        forceClear: () => {
            requestTimeouts.forEach(timeout => clearTimeout(timeout));
            requestTimeouts.clear();
            requestList.length = 0;
            currentIndex = 0;
        },
    };
};
