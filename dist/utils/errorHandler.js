export class ApiError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = 'ApiError';
    }
}
export function handleError(error) {
    if (error instanceof ApiError) {
        console.error(`API Error: ${error.message} (Status: ${error.statusCode})`);
    }
    else if (error instanceof Error) {
        console.error(`General Error: ${error.message}`);
    }
    else {
        console.error('Unknown error occurred');
    }
}
//# sourceMappingURL=errorHandler.js.map