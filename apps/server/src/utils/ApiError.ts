export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message = "Something went wrong",
    public errors: unknown[] = [],
  ) {
    super(message);
  }}