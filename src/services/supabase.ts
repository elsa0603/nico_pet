import { createClient } from '@supabase/supabase-js';
import type { Booking } from '../types/booking';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 檢查環境變數
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase 環境變數未設定！');
  console.error('請確認 .env 檔案中包含：');
  console.error('VITE_SUPABASE_URL=your_supabase_url');
  console.error('VITE_SUPABASE_ANON_KEY=your_supabase_anon_key');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// CRUD 操作

// 建立預約
export async function createBooking(booking: Omit<Booking, 'id'>): Promise<Booking> {
  if (!supabase) {
    throw new Error('Supabase 未正確設定，請檢查環境變數');
  }

  // 驗證必要欄位
  if (!booking.c_name || !booking.phone || !booking.pet_name || !booking.time) {
    throw new Error('請填寫所有必填欄位');
  }

  const { data, error } = await supabase
    .from('nico')
    .insert([booking])
    .select()
    .single();

  if (error) {
    console.error('Supabase 錯誤詳情:', error);
    
    // 提供更詳細的錯誤訊息
    if (error.code === 'PGRST116') {
      throw new Error('資料表不存在，請確認 Supabase 資料表已建立');
    } else if (error.code === '42501') {
      throw new Error('權限不足，請檢查 Supabase RLS 政策設定');
    } else if (error.code === '23505') {
      throw new Error('資料已存在');
    } else {
      throw new Error(`建立預約失敗: ${error.message}`);
    }
  }

  if (!data) {
    throw new Error('建立預約失敗：未返回資料');
  }

  return data;
}

// 讀取所有預約
export async function getAllBookings(): Promise<Booking[]> {
  if (!supabase) {
    throw new Error('Supabase 未正確設定，請檢查環境變數');
  }

  const { data, error } = await supabase
    .from('nico')
    .select('*')
    .order('time', { ascending: false });

  if (error) {
    throw new Error(`讀取預約失敗: ${error.message}`);
  }

  return data || [];
}

// 讀取單一預約
export async function getBookingById(id: string): Promise<Booking> {
  if (!supabase) {
    throw new Error('Supabase 未正確設定，請檢查環境變數');
  }

  const { data, error } = await supabase
    .from('nico')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    throw new Error(`讀取預約失敗: ${error.message}`);
  }

  return data;
}

// 更新預約
export async function updateBooking(id: string, updates: Partial<Booking>): Promise<Booking> {
  if (!supabase) {
    throw new Error('Supabase 未正確設定，請檢查環境變數');
  }

  // 先檢查記錄是否存在
  const { data: existingData, error: checkError } = await supabase
    .from('nico')
    .select('id')
    .eq('id', id)
    .maybeSingle();

  if (checkError) {
    throw new Error(`檢查預約失敗: ${checkError.message}`);
  }

  if (!existingData) {
    throw new Error('找不到要更新的預約記錄');
  }

  // 執行更新（使用 .select() 返回更新後的資料）
  console.log('準備更新預約:', { id, updates });
  
  const { data: updateData, error: updateError } = await supabase
    .from('nico')
    .update(updates)
    .eq('id', id)
    .select();

  if (updateError) {
    console.error('Supabase 更新錯誤詳情:', updateError);
    
    // 如果是權限錯誤，提供更明確的訊息
    if (updateError.code === '42501' || updateError.message.includes('permission')) {
      throw new Error('更新權限不足，請檢查 Supabase RLS 政策設定。請執行 supabase_fix_update_rls.sql');
    }
    
    throw new Error(`更新預約失敗: ${updateError.message}`);
  }

  // 檢查更新是否真的執行了
  if (!updateData || updateData.length === 0) {
    console.warn('更新操作未返回資料，可能沒有匹配的記錄或權限不足');
    
    // 嘗試重新查詢以確認記錄是否存在
    const { data: checkData, error: checkError } = await supabase
      .from('nico')
      .select('id, status')
      .eq('id', id);
    
    if (checkError) {
      console.error('檢查記錄失敗:', checkError);
      throw new Error(`更新失敗: 無法驗證更新結果 - ${checkError.message}`);
    }
    
    if (!checkData || checkData.length === 0) {
      throw new Error('找不到要更新的預約記錄');
    }
    
    // 如果記錄存在但更新沒有返回資料，可能是權限問題
    console.warn('記錄存在但更新未返回資料，可能是 RLS 政策問題');
    throw new Error('更新權限不足，請檢查 Supabase RLS 政策設定。請執行 supabase_fix_update_rls.sql');
  }

  // 驗證更新是否真的改變了資料
  const updatedRecord = updateData[0];
  console.log('更新後的資料:', updatedRecord);
  
  // 檢查關鍵欄位是否真的更新了
  for (const [key, value] of Object.entries(updates)) {
    const actualValue = updatedRecord[key];
    
    // 對於時間欄位，需要特殊處理（比較時間值而不是字串格式）
    if (key === 'time' && value && actualValue) {
      try {
        const expectedDate = new Date(value as string);
        const actualDate = new Date(actualValue as string);
        
        // 比較時間戳（忽略毫秒差異）
        if (Math.abs(expectedDate.getTime() - actualDate.getTime()) > 1000) {
          console.warn(`警告: 欄位 ${key} 時間值不同。期望: ${value}, 實際: ${actualValue}`);
        } else {
          // 時間值相同，只是格式不同，這是正常的
          console.log(`欄位 ${key} 已正確更新（時間值相同，格式不同是正常的）`);
        }
      } catch (dateError) {
        // 如果無法解析日期，使用字串比較
        if (value !== actualValue) {
          console.warn(`警告: 欄位 ${key} 未正確更新。期望: ${value}, 實際: ${actualValue}`);
        }
      }
    } else {
      // 其他欄位直接比較
      if (actualValue !== value) {
        console.warn(`警告: 欄位 ${key} 未正確更新。期望: ${value}, 實際: ${actualValue}`);
      }
    }
  }

  if (updateData.length > 1) {
    console.warn('更新返回了多筆資料，返回第一筆');
  }

  return updatedRecord;
}

// 刪除預約
export async function deleteBooking(id: string): Promise<void> {
  if (!supabase) {
    throw new Error('Supabase 未正確設定，請檢查環境變數');
  }

  const { error } = await supabase
    .from('nico')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`刪除預約失敗: ${error.message}`);
  }
}
