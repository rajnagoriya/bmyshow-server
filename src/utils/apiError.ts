export type ApiErrorDetails = {
  field?: string;
  message: string;
  code?: string;
};

export default class ApiError extends Error {
  statusCode: number;
  details: ApiErrorDetails[] | undefined;
  isOperational: boolean;

  constructor(statusCode: number, message: string, details?: ApiErrorDetails[]) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
