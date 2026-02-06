export declare class ApiError extends Error {
    statusCode?: number | undefined;
    constructor(message: string, statusCode?: number | undefined);
}
export declare function handleError(error: any): void;
//# sourceMappingURL=errorHandler.d.ts.map