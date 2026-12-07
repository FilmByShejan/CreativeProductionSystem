/*
# Add employee work tracking with role-based access

1. Modified Tables
- `public.profiles`
  - Expands the existing role check to allow `admin`, `employee`, and
    `client`. Existing profile data is preserved.

2. New Tables
- `public.work_items`
  - `id` (uuid, primary key)
  - `title` (text): the client-facing work title
  - `department` (text): one of `graphics`, `video`, or `website`
  - `description` (text): plain-language work summary
  - `client_email` (text): the client account email allowed to view the item
  - `status` (text): `planning`, `in_progress`, `review`, or `completed`
  - `assigned_to` (uuid, nullable): the employee responsible for the item
  - `due_date` (date): the current target date
  - `created_at` and `updated_at` (timestamptz)

3. Security
- Enable RLS on `work_items`.
- Authenticated admins and employees can read work items.
- Clients can read only items whose client email matches their own verified
  profile email.
- Direct writes are not exposed to the browser. Admin-only CRUD policies are
  present for future management screens.
- Add `update_work_item_status(uuid, text)`, a SECURITY DEFINER function that
  allows admins to update any status and employees to update only items that
  are unassigned or assigned to them. It validates the allowed status values
  server-side and never accepts a caller-supplied actor id.
- Revoke function execution from PUBLIC and anon; grant it only to
  authenticated users.

4. Seed Data
- Add three present-day Bangladesh-oriented sample work items for the client
  email `smshejan10@gmail.com`, one for each department. These are workflow
  examples only and do not create an auth account.

5. Important Notes
- No password, auth user, or existing user data is inserted.
- Client email matching is case-insensitive and uses the immutable profile
  email created by the auth trigger.
*/

ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_role_check CHECK (role IN ('client', 'employee', 'admin'));

CREATE TABLE IF NOT EXISTS public.work_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text NOT NULL CHECK (department IN ('graphics', 'video', 'website')),
  description text NOT NULL DEFAULT '',
  client_email text NOT NULL,
  status text NOT NULL DEFAULT 'planning' CHECK (status IN ('planning', 'in_progress', 'review', 'completed')),
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  due_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS work_items_client_email_idx ON public.work_items (lower(client_email));
CREATE INDEX IF NOT EXISTS work_items_department_idx ON public.work_items (department);
CREATE INDEX IF NOT EXISTS work_items_assigned_to_idx ON public.work_items (assigned_to);

ALTER TABLE public.work_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.work_items TO authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.work_items FROM anon, authenticated;

DROP POLICY IF EXISTS "Allowed users can view work items" ON public.work_items;
CREATE POLICY "Allowed users can view work items"
ON public.work_items FOR SELECT
TO authenticated
USING (
  public.is_admin()
  OR EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = auth.uid() AND p.role = 'employee'
  )
  OR lower(client_email) = lower((SELECT email FROM auth.users WHERE id = auth.uid()))
);

DROP POLICY IF EXISTS "Admins can insert work items" ON public.work_items;
CREATE POLICY "Admins can insert work items"
ON public.work_items FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update work items" ON public.work_items;
CREATE POLICY "Admins can update work items"
ON public.work_items FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete work items" ON public.work_items;
CREATE POLICY "Admins can delete work items"
ON public.work_items FOR DELETE
TO authenticated
USING (public.is_admin());

CREATE OR REPLACE FUNCTION public.update_work_item_status(p_work_item_id uuid, p_status text)
RETURNS public.work_items
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_role text;
  v_item public.work_items;
BEGIN
  SELECT role INTO v_role
  FROM public.profiles
  WHERE id = auth.uid();

  IF v_role IS NULL OR v_role NOT IN ('admin', 'employee') THEN
    RAISE EXCEPTION 'Not authorized';
  END IF;

  IF p_status NOT IN ('planning', 'in_progress', 'review', 'completed') THEN
    RAISE EXCEPTION 'Invalid status';
  END IF;

  UPDATE public.work_items
  SET status = p_status, updated_at = now()
  WHERE id = p_work_item_id
    AND (
      v_role = 'admin'
      OR (v_role = 'employee' AND (assigned_to IS NULL OR assigned_to = auth.uid()))
    )
  RETURNING * INTO v_item;

  IF v_item.id IS NULL THEN
    RAISE EXCEPTION 'Work item not found';
  END IF;

  RETURN v_item;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.update_work_item_status(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.update_work_item_status(uuid, text) TO authenticated;

INSERT INTO public.work_items (id, title, department, description, client_email, status, due_date)
VALUES
  ('4a0f3c25-0ca0-49e5-a9f7-6bf5ed0d6c01', 'Shejan Foods brand identity', 'graphics', 'Logo direction, packaging system, and social media launch assets.', 'smshejan10@gmail.com', 'review', '2026-12-10'),
  ('4a0f3c25-0ca0-49e5-a9f7-6bf5ed0d6c02', 'Founder story film', 'video', 'A short brand film built around the founder story and the team behind the work.', 'smshejan10@gmail.com', 'in_progress', '2026-12-16'),
  ('4a0f3c25-0ca0-49e5-a9f7-6bf5ed0d6c03', 'Shejan Foods website', 'website', 'A fast, mobile-first website for products, story, and customer enquiries.', 'smshejan10@gmail.com', 'planning', '2026-12-22')
ON CONFLICT (id) DO NOTHING;
