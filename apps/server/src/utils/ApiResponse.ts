export class ApiResponse<T> {
  readonly success = true;

  constructor(
    public data: T,
    public message = "Success",
  ) {}
}