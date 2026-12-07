-- ============================================================
-- DEMO SEED: product lines and sample products for the client demo.
-- Run AFTER supabase/schema.sql. Safe to re-run (ON CONFLICT DO NOTHING).
-- No prices and no image URLs: the site shows "Price on request" and
-- placeholder tiles until real data is added from the admin panel.
-- ============================================================

INSERT INTO public.categories (name, slug, description, is_active) VALUES
  ('Pulses',  'pulses',  'Split and whole pulses for everyday cooking and bulk supply.', TRUE),
  ('Spices',  'spices',  'Whole and ground spices selected for aroma, colour and purity.', TRUE),
  ('Makhana', 'makhana', 'Premium fox nuts (makhana) for snacking and cooking.', TRUE),
  ('Grains',  'grains',  'Staple grains packed for dependable quality.', TRUE)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.products (category_id, name, slug, description, price, unit, image_url, is_active) VALUES
  ((SELECT id FROM public.categories WHERE slug = 'pulses'), 'Yellow Moong Dal', 'yellow-moong-dal',
    'Split yellow moong dal, cleaned and graded.', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'pulses'), 'Toor Dal', 'toor-dal',
    'Split pigeon peas, a staple for everyday cooking.', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'pulses'), 'Kabuli Chana', 'kabuli-chana',
    'Large white chickpeas for bulk supply.', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'pulses'), 'Masoor Dal', 'masoor-dal',
    'Split red lentils, quick cooking.', NULL, 'kg', NULL, TRUE),

  ((SELECT id FROM public.categories WHERE slug = 'spices'), 'Turmeric Finger', 'turmeric-finger',
    'Whole turmeric fingers with bright colour.', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'spices'), 'Cumin Seeds', 'cumin-seeds',
    'Whole cumin seeds with strong aroma.', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'spices'), 'Red Chilli Powder', 'red-chilli-powder',
    'Ground red chilli for colour and heat.', NULL, 'kg', NULL, TRUE),

  ((SELECT id FROM public.categories WHERE slug = 'makhana'), 'Premium Makhana', 'premium-makhana',
    'Large, premium-grade fox nuts (makhana).', NULL, 'kg', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'makhana'), 'Roasted Makhana', 'roasted-makhana',
    'Lightly roasted makhana, ready to snack.', NULL, 'kg', NULL, TRUE),

  ((SELECT id FROM public.categories WHERE slug = 'grains'), 'Basmati Rice', 'basmati-rice',
    'Long-grain basmati rice for bulk buyers.', NULL, 'ton', NULL, TRUE),
  ((SELECT id FROM public.categories WHERE slug = 'grains'), 'Pearl Millet (Bajra)', 'pearl-millet-bajra',
    'Whole pearl millet, a nutritious staple grain.', NULL, 'ton', NULL, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- Demo product images (placeholders in public/images/products).
-- Replace these from the admin panel once real photos are available.
UPDATE public.products SET image_url = '/images/products/' || slug || '.svg'
WHERE image_url IS NULL
  AND slug IN (
    'yellow-moong-dal', 'toor-dal', 'kabuli-chana', 'masoor-dal',
    'turmeric-finger', 'cumin-seeds', 'red-chilli-powder',
    'premium-makhana', 'roasted-makhana',
    'basmati-rice', 'pearl-millet-bajra'
  );
