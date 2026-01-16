import { AUTH_ERRORS } from "@/lib/constants/authorization.constants"
import { AuthorizationError } from "blitz"

// Asserts that the current user is the owner of a resource.
export function assertOwnership(
  ownerId: string | null | undefined,
  currentUserId: string,
  message = AUTH_ERRORS.NOT_AUTHORIZED
): void {
  if (ownerId !== currentUserId) {
    throw new AuthorizationError(message)
  }
}

// Asserts that a resource exists (is not null or undefined).
export function assertResourceExists<T>(
  resource: T | null | undefined,
  message: string
): asserts resource is T {
  if (!resource) {
    throw new AuthorizationError(message)
  }
}
