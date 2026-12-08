ALTER TABLE public.site_content
  ADD COLUMN is_published BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE public.site_images
  ADD COLUMN is_published BOOLEAN NOT NULL DEFAULT TRUE;

DROP POLICY IF EXISTS "Anyone can read site content" ON public.site_content;
CREATE POLICY "Anyone can read published site content"
  ON public.site_content
  FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);

DROP POLICY IF EXISTS "Anyone can read site images" ON public.site_images;
CREATE POLICY "Anyone can read published site images"
  ON public.site_images
  FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);

DROP POLICY IF EXISTS "Anyone can view CMS images" ON storage.objects;
CREATE POLICY "Admins can view CMS images"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (bucket_id = 'cms-images' AND public.is_admin(auth.uid()));