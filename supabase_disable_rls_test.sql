-- ⚠️ 警告：此 SQL 僅用於測試環境
-- 完全關閉 RLS，允許所有操作（不建議用於生產環境）

-- 暫時關閉 RLS（僅用於測試）
ALTER TABLE nico DISABLE ROW LEVEL SECURITY;

-- 如果需要重新啟用 RLS，請執行：
-- ALTER TABLE nico ENABLE ROW LEVEL SECURITY;
-- 然後執行 supabase_fix_rls.sql 或 supabase_simple_rls.sql
