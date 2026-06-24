import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export interface ApiErrorResponse {
    success: boolean;
    errorCode: string;
    message: string;
}

export function isFetchBaseQueryError(
    error: unknown
  ): error is FetchBaseQueryError {
    return (
      typeof error === "object" &&
      error !== null &&
      "status" in error
    );
  }
  
  export function getErrorMessage(
    error: unknown
  ): string {
    if (isFetchBaseQueryError(error)) {
      const errorData = error.data as ApiErrorResponse;
  
      return errorData.message ?? "Request failed";
    }
  
    return "Something went wrong";
  }