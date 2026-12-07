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

-- 7. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;

-- Public can view active categories & products
DROP POLICY IF EXISTS "Public can read active categories" ON public.categories;
CREATE POLICY "Public can read active categories"
ON public.categories FOR SELECT
TO anon, authenticated
USING (is_active = TRUE OR auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Public can read active products" ON public.products;
CREATE POLICY "Public can read active products"
ON public.products FOR SELECT
TO anon, authenticated
USING (is_active = TRUE OR auth.role() = 'authenticated');

-- Public can submit website inquiry forms
DROP POLICY IF EXISTS "Public can insert form submissions" ON public.form_submissions;
CREATE POLICY "Public can insert form submissions"
ON public.form_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (TRUE);

-- Authenticated admin users have full access
DROP POLICY IF EXISTS "Admins manage categories" ON public.categories;
CREATE POLICY "Admins manage categories"
ON public.categories FOR ALL
TO authenticated
USING (TRUE)
WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admins manage products" ON public.products;
CREATE POLICY "Admins manage products"
ON public.products FOR ALL
TO authenticated
USING (TRUE)
WITH CHECK (TRUE);

DROP POLICY IF EXISTS "Admins manage form submissions" ON public.form_submissions;
CREATE POLICY "Admins manage form submissions"
ON public.form_submissions FOR ALL
TO authenticated
USING (TRUE)
WITH CHECK (TRUE);

-- 8. PRODUCT IMAGE STORAGE (uploads from the admin product form)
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
WITH CHECK (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admins update product images" ON storage.objects;
CREATE POLICY "Admins update product images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admins delete product images" ON storage.objects;
CREATE POLICY "Admins delete product images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'product-images');
