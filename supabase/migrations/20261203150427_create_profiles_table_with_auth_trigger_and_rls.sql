/*
# Create profiles table with auth trigger and RLS

1. New Tables
- `profiles`
  - `id` (uuid, primary key, references auth.users.id, cascade on delete)
  - `full_name` (text, not null, defaults to empty string)
  - `email` (text, not null)
  - `role` (text, not null, defaults to 'client', restricted to 'client' or 'admin')
  - `created_at` (timestamptz, not null, defaults to now())

2. Modified Tables
- `auth.users` — gets an AFTER INSERT trigger `on_auth_user_created` that
  automatically creates a matching `profiles` row. This means registration
  can never create duplicate profiles (ON CONFLICT DO NOTHING) and users can
  never choose their own role: the trigger always assigns 'client'.

3. Security
- Enable RLS on `profiles`.
- Grant SELECT on `profiles` to `authenticated` only.
- Policy: users can read ONLY their own profile (auth.uid() = id).
- No INSERT/UPDATE/DELETE policies: profile rows are created by the trigger
  and are read-only for this MVP, so clients cannot tamper with roles.
- New function `is_admin()` (SECURITY DEFINER, stable): returns true only if
  the caller's profile row has role 'admin'. EXECUTE revoked from public/anon.
- New function `admin_list_profiles()` (SECURITY DEFINER): returns every
  profile joined with the secure `last_sign_in_at` timestamp from auth.users,
  but ONLY for callers where `is_admin()` is true. EXECUTE revoked from
  public/anon, granted to `authenticated`. This is the trusted server-side
  path the admin dashboard uses to list registered users.

4. Important Notes
- Roles live in the database, never in user-editable metadata, so frontend
  role claims cannot be forged.
- The admin account is promoted manually by updating the role on that
  user's profile row.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL,
  role text NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;

CREATE POLICY "Users can view own profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    'client'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT exists (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_list_profiles()
RETURNS TABLE (
  id uuid,
  full_name text,
  email text,
  role text,
  created_at timestamptz,
  last_sign_in_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.id,
    p.full_name,
    p.email,
    p.role,
    p.created_at,
    u.last_sign_in_at
  FROM public.profiles p
  LEFT JOIN auth.users u ON u.id = p.id
  WHERE public.is_admin()
$$;

REVOKE EXECUTE ON FUNCTION public.admin_list_profiles() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_profiles() TO authenticated;
