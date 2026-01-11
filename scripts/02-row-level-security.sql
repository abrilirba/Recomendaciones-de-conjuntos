-- Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE colorimetry_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE style_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE lookbook_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE lookbook_outfits ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE advisors ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Colorimetry analysis policies
CREATE POLICY "Users can view own colorimetry"
  ON colorimetry_analysis FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own colorimetry"
  ON colorimetry_analysis FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own colorimetry"
  ON colorimetry_analysis FOR UPDATE
  USING (auth.uid() = user_id);

-- Style preferences policies
CREATE POLICY "Users can view own style preferences"
  ON style_preferences FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own style preferences"
  ON style_preferences FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own style preferences"
  ON style_preferences FOR UPDATE
  USING (auth.uid() = user_id);

-- Products policies (public read, admin write)
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

-- Outfits policies
CREATE POLICY "Users can view own outfits"
  ON outfits FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own outfits"
  ON outfits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own outfits"
  ON outfits FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own outfits"
  ON outfits FOR DELETE
  USING (auth.uid() = user_id);

-- Lookbook collections policies
CREATE POLICY "Users can view own collections"
  ON lookbook_collections FOR SELECT
  USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "Users can insert own collections"
  ON lookbook_collections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own collections"
  ON lookbook_collections FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own collections"
  ON lookbook_collections FOR DELETE
  USING (auth.uid() = user_id);

-- Lookbook outfits policies
CREATE POLICY "Users can view lookbook outfits"
  ON lookbook_outfits FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM lookbook_collections
      WHERE id = collection_id AND (user_id = auth.uid() OR is_public = true)
    )
  );

CREATE POLICY "Users can manage own lookbook outfits"
  ON lookbook_outfits FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM lookbook_collections
      WHERE id = collection_id AND user_id = auth.uid()
    )
  );

-- Cart policies
CREATE POLICY "Users can view own cart"
  ON cart FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert into own cart"
  ON cart FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own cart"
  ON cart FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete from own cart"
  ON cart FOR DELETE
  USING (auth.uid() = user_id);

-- Favorites policies
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorites"
  ON favorites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE
  USING (auth.uid() = user_id);

-- Advisors policies (public read)
CREATE POLICY "Anyone can view advisors"
  ON advisors FOR SELECT
  USING (true);

-- Consultations policies
CREATE POLICY "Users can view own consultations"
  ON consultations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own consultations"
  ON consultations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own consultations"
  ON consultations FOR UPDATE
  USING (auth.uid() = user_id);
