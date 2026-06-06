
CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  price numeric(10,2) NOT NULL DEFAULT 0,
  category text DEFAULT '',
  colors text[] DEFAULT '{}',
  sizes text[] DEFAULT '{}',
  tags text[] DEFAULT '{}',
  main_image text DEFAULT '',
  images text[] DEFAULT '{}',
  video text DEFAULT '',
  stock integer DEFAULT 0,
  published boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published products"
  ON public.products FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can read all products"
  ON public.products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert products"
  ON public.products FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update products"
  ON public.products FOR UPDATE
  USING (true) WITH CHECK (true);

CREATE POLICY "Anyone can delete products"
  ON public.products FOR DELETE
  USING (true);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

CREATE TRIGGER products_set_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-media', 'product-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read product-media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-media');

CREATE POLICY "Anyone upload product-media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-media');

CREATE POLICY "Anyone update product-media"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-media') WITH CHECK (bucket_id = 'product-media');

CREATE POLICY "Anyone delete product-media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-media');
