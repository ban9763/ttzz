export interface Result<T = any> {
    code: number | string;
    msg: string;
    data: T;
    isOk: () => void;
}

export interface PageResult<T = any> {
    total: number;
    records: T[];
}

export interface pagePagination {
    current: number;
    size: number;
}
