package app.api;

import java.util.Map;

/**
 * The error body every endpoint returns on failure.
 *
 * <p>{@code code} names which {@link ErrorCode} fired, {@code message} is a short human-readable
 * explanation, and {@code fieldErrors} carries field-level detail (for example which request field
 * was invalid) when the error is about specific fields; it is empty otherwise.
 */
public record ApiError(String code, String message, Map<String, String> fieldErrors) {

  public ApiError(ErrorCode errorCode) {
    this(errorCode.name(), errorCode.getMessage(), Map.of());
  }

  public ApiError(ErrorCode errorCode, Map<String, String> fieldErrors) {
    this(errorCode.name(), errorCode.getMessage(), fieldErrors);
  }
}
