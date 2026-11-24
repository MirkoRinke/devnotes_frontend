import type { ApiEndpointEnums } from '../enums/api-endpoint';

const RESTRICTED_ENDPOINTS: readonly string[] = ['USER_POSTS', 'FAVORITE_POSTS'];

/**
 * Checks if the given endpoint can only be accessed by authenticated users.
 *
 * @param endPoint The endpoint key to check.
 * @returns True if the endpoint requires authentication, false otherwise.
 */
export function isRestrictedEndpoint(endPoint: keyof typeof ApiEndpointEnums | null): boolean {
  return endPoint !== null && RESTRICTED_ENDPOINTS.includes(endPoint);
}

/**
 * Builds the endpoint specific API filters (e.g. only published posts, or only posts of the current user).
 * For USER_POSTS the user_id filter is only added if a user is logged in.
 *
 * @param endPoint The endpoint key.
 * @param userId The id of the current user, or null if not logged in.
 * @param status Optional status filter, only applied for USER_POSTS.
 * @returns An object with the filter keys and values, e.g. { 'filter[status]': 'eq:published' }.
 */
export function buildEndpointFilters(endPoint: keyof typeof ApiEndpointEnums | null, userId: number | null, status?: string | null): Record<string, string> {
  const filters: Record<string, string> = {};

  if (endPoint === 'POSTS') {
    filters['filter[status]'] = 'eq:published';
  } else if (endPoint === 'USER_POSTS') {
    if (status) filters['filter[status]'] = `eq:${status}`;
    if (userId !== null) filters['filter[user_id]'] = `eq:${userId}`;
  }

  return filters;
}
