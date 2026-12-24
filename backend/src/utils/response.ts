export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export const successResponse = <T = null>(
  data: T,
  message = 'Success',
): ApiResponse<T> => ({
  success: true,
  message,
  data,
  timestamp: new Date().toISOString(),
});

export const errorResponse = (
  message = 'Error',
  data: null = null,
): ApiResponse<null> => ({
  success: false,
  message,
  data,
  timestamp: new Date().toISOString(),
});
