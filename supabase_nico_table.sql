-- 建立預約資料表 nico
CREATE TABLE IF NOT EXISTS nico (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  c_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  pet_type TEXT NOT NULL CHECK (pet_type IN ('貓', '狗')),
  pet_name TEXT NOT NULL,
  time TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'no' CHECK (status IN ('yes', 'no')),
  msg TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 建立索引以提升查詢效能
CREATE INDEX IF NOT EXISTS idx_nico_time ON nico(time DESC);
CREATE INDEX IF NOT EXISTS idx_nico_status ON nico(status);
CREATE INDEX IF NOT EXISTS idx_nico_created_at ON nico(created_at DESC);

-- 建立更新時間的自動更新函數
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 建立觸發器，自動更新 updated_at
CREATE TRIGGER update_nico_updated_at
  BEFORE UPDATE ON nico
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 啟用 Row Level Security (RLS) - 可選
-- 如果需要公開寫入，可以設定策略允許匿名插入
ALTER TABLE nico ENABLE ROW LEVEL SECURITY;

-- 允許匿名用戶插入預約資料（根據需求調整）
CREATE POLICY "允許匿名用戶插入預約"
  ON nico
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 允許認證用戶查看所有預約（管理員用）
CREATE POLICY "允許認證用戶查看預約"
  ON nico
  FOR SELECT
  TO authenticated
  USING (true);

-- 允許認證用戶更新預約狀態（管理員用）
CREATE POLICY "允許認證用戶更新預約"
  ON nico
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 允許認證用戶刪除預約（管理員用）
CREATE POLICY "允許認證用戶刪除預約"
  ON nico
  FOR DELETE
  TO authenticated
  USING (true);
