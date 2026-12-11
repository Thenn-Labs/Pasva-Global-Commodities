-- ============================================================
-- SUPABASE (PostgreSQL) SCHEMA + RLS POLICIES FOR NEXT.JS APP
-- Run in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_id BIGINT REFERENCES public.categories(id) ON DELETE SET NULL ON UPDATE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    price NUMERIC(10, 2),
    unit TEXT,
    image_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. WEBSITE FORM SUBMISSIONS TABLE
CREATE TABLE IF NOT EXISTS public.form_submissions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company_name TEXT,
    product_id BIGINT REFERENCES public.products(id) ON DELETE SET NULL ON UPDATE CASCADE,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. AUTO-UPDATE "updated_at" TRIGGER
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at
BEFORE UPDATE ON public.categories
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
BEFORE UPDATE ON public.products
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. DASHBOARD STATS VIEW
CREATE OR REPLACE VIEW public.dashboard_stats
WITH (security_invoker = true) AS
SELECT
    (SELECT COUNT(*) FROM public.products) AS total_products,
    (SELECT COUNT(*) FROM public.categories) AS total_categories,
    (SELECT COUNT(*) FROM public.form_submissions) AS total_inquiries,
    (SELECT COUNT(*) FROM public.form_submissions WHERE status = 'new') AS new_inquiries;

-- 6. EXCEL / CSV EXPORT VIEW
CREATE OR REPLACE VIEW public.form_submissions_export
WITH (security_invoker = true) AS
SELECT
    f.id AS "ID",
    f.full_name AS "Full Name",
    f.email AS "Email",
    f.phone AS "Phone",
    f.company_name AS "Company",
    COALESCE(p.name, 'General Inquiry') AS "Product",
    f.subject AS "Subject",
    f.message AS "Message",
    f.status AS "Status",
    TO_CHAR(f.created_at, 'YYYY-MM-DD HH24:MI:SS') AS "Submitted At"
FROM public.form_submissions f
LEFT JOIN public.products p ON f.product_id = p.id
ORDER BY f.created_at DESC;

-- 7. ADMINS
-- Only users listed here can use the admin panel. Signing up or logging in
-- does not make anyone an admin. Add one with supabase/add-admin.sql.
CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
-- No policies on admin_users: it can't be read or changed through the public API.

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
    SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid());
$$;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- 8. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Public can view active categories & products
DROP POLICY IF EXISTS "Public can read active categories" ON public.categories;
CREATE POLICY "Public can read active categories"
ON public.categories FOR SELECT
TO anon, authenticated
USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Public can read active products" ON public.products;
CREATE POLICY "Public can read active products"
ON public.products FOR SELECT
TO anon, authenticated
USING (is_active = TRUE OR public.is_admin());

-- Public can submit website inquiry forms
DROP POLICY IF EXISTS "Public can insert form submissions" ON public.form_submissions;
CREATE POLICY "Public can insert form submissions"
ON public.form_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (TRUE);

-- Admins (listed in public.admin_users) have full access
DROP POLICY IF EXISTS "Admins manage categories" ON public.categories;
CREATE POLICY "Admins manage categories"
ON public.categories FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins manage products" ON public.products;
CREATE POLICY "Admins manage products"
ON public.products FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins manage form submissions" ON public.form_submissions;
CREATE POLICY "Admins manage form submissions"
ON public.form_submissions FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

-- 9. PRODUCT IMAGE STORAGE (uploads from the admin product form)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-images', 'product-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admins upload product images" ON storage.objects;
CREATE POLICY "Admins upload product images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins update product images" ON storage.objects;
CREATE POLICY "Admins update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins delete product images" ON storage.objects;
CREATE POLICY "Admins delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin());

GRANT SELECT ON public.categories, public.products TO anon, authenticated;

-- 10. CERTIFICATIONS (licences and registrations page)
CREATE TABLE IF NOT EXISTS public.certifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,                        -- e.g. FSSAI, APEDA, IEC
    image_url TEXT,                            -- uploaded certificate image
    website_url TEXT,                          -- government / verification site
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_certifications_updated_at ON public.certifications;
CREATE TRIGGER trg_certifications_updated_at
BEFORE UPDATE ON public.certifications
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.certifications ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.certifications TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.certifications TO authenticated;

DROP POLICY IF EXISTS "Public can read active certifications" ON public.certifications;
CREATE POLICY "Public can read active certifications"
ON public.certifications FOR SELECT
TO anon, authenticated
USING (is_active = TRUE OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage certifications" ON public.certifications;
CREATE POLICY "Admins manage certifications"
ON public.certifications FOR ALL
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('certificate-images', 'certificate-images', TRUE, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view certificate images" ON storage.objects;
CREATE POLICY "Public can view certificate images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'certificate-images');

DROP POLICY IF EXISTS "Admins upload certificate images" ON storage.objects;
CREATE POLICY "Admins upload certificate images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'certificate-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins update certificate images" ON storage.objects;
CREATE POLICY "Admins update certificate images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'certificate-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins delete certificate images" ON storage.objects;
CREATE POLICY "Admins delete certificate images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'certificate-images' AND public.is_admin());
