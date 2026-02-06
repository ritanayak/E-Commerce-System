export class ApiError extends Error {
    constructor(message: string, public statusCode?: number) {
        super(message);
        this.name = 'ApiError';
    }
}

export function handleError(error: any): void {
    if (error instanceof ApiError) {
        console.error(`API Error: ${error.message} (Status: ${error.statusCode})`);
    } else if (error instanceof Error) {
        console.error(`General Error: ${error.message}`);
    } else {
        console.error('Unknown error occurred');
    }
}
