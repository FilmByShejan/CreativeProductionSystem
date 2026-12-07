/*
# Lock down trigger function execution

1. Security changes
- Revoke EXECUTE on `public.handle_new_user()` from PUBLIC, anon, and
  authenticated. The function is only ever invoked internally as the
  `on_auth_user_created` trigger on auth.users, so no role should be able
  to call it directly through the Data API.

2. Important Notes
- `public.is_admin()` and `public.admin_list_profiles()` remain executable
  by `authenticated` by design: `admin_list_profiles()` returns rows only
  when the caller's profile has role 'admin', and `is_admin()` only returns
  a boolean.
*/

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
