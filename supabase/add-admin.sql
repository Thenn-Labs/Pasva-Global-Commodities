-- Give an existing account admin access.
-- 1. Create the account first: Supabase Dashboard -> Authentication -> Users -> Add user.
-- 2. Put its email below and run this in the SQL Editor.
INSERT INTO public.admins (user_id)
SELECT id FROM auth.users WHERE email = 'admin@example.com'
ON CONFLICT (user_id) DO NOTHING;

-- Check who is an admin:
-- SELECT u.email FROM public.admins a JOIN auth.users u ON u.id = a.user_id;

-- Remove an admin:
-- DELETE FROM public.admins WHERE user_id = (SELECT id FROM auth.users WHERE email = 'admin@example.com');
