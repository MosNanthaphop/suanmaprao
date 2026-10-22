export async function api(path, options = {}, password = '') {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (password) headers.Authorization = `Bearer ${password}`;

  const response = await fetch(path, {
    ...options,
    headers
  });
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`API ตอบกลับไม่ใช่ JSON (HTTP ${response.status})`);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`อ่านคำตอบจาก API ไม่ได้ (HTTP ${response.status})`);
  }

  if (!response.ok) {
    const error = new Error(data.error || 'ไม่สามารถบันทึกข้อมูลได้');
    error.status = response.status;
    throw error;
  }

  return data;
}
