export default class ApiResponse<T> {
    success: boolean;
    message: string;
    data: T | undefined;
    meta: Record<string, unknown> | undefined;
    constructor(args: {
        message: string;
        data?: T;
        meta?: Record<string, unknown>;
    });
}
//# sourceMappingURL=apiResponse.d.ts.map