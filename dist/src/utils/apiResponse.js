"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ApiResponse {
    constructor(args) {
        this.success = true;
        this.message = args.message;
        this.data = args.data;
        this.meta = args.meta;
    }
}
exports.default = ApiResponse;
//# sourceMappingURL=apiResponse.js.map