export default class ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | undefined;
  meta: Record<string, unknown> | undefined;

  constructor(args: { message: string; data?: T; meta?: Record<string, unknown> }) {
    this.success = true;
    this.message = args.message;
    this.data = args.data;
    this.meta = args.meta;
  }
}