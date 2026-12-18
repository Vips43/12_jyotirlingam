import { NextResponse } from "next/server";

// Custom error class so you can throw specific HTTP status codes anywhere
export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Higher-Order Function acting like Express error-handling middleware
export function withErrorHandler(handler) {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      console.error(`[API Error] ${request.method} ${request.url}:`, error);

      // 1. Handle custom ApiError thrown by your code
      if (error instanceof ApiError) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: error.statusCode },
        );
      }

      // 2. Handle Mongoose bad ObjectId (CastError) or ValidationError
      if (error.name === "CastError") {
        return NextResponse.json(
          { success: false, error: "Invalid ID format" },
          { status: 400 },
        );
      }

      if (error.name === "ValidationError") {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: 400 },
        );
      }

      // 3. Handle Gemini API rate limits / overload errors
      if (error?.status === 429 || error?.status === 503) {
        return NextResponse.json(
          { success: false, error: "AI service is busy. Please try again." },
          { status: 503 },
        );
      }

      // 4. Default fallback for unexpected server crashes
      return NextResponse.json(
        { success: false, error: "Internal Server Error" },
        { status: 500 },
      );
    }
  };
}
