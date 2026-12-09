/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  // Ngày của now theo giờ máy, dạng YYYY-MM-DD, để so chuỗi với due.
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    if (typeof t.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due)) continue;
    if (!(t.due < today)) continue;
    const name = typeof t.assignee === 'string' && t.assignee.trim() !== '' ? t.assignee.trim() : 'Chưa giao';
    result[name] = (result[name] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
