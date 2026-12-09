const { filterByStatus } = require('./filters');

/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const activeKey = normalized === 'active' || normalized === 'done' ? normalized : 'all';
  const tabs = [
    { key: 'all', label: `Tất cả (${filterByStatus(tasks, 'all').length})` },
    { key: 'active', label: `Đang làm (${filterByStatus(tasks, 'active').length})` },
    { key: 'done', label: `Đã xong (${filterByStatus(tasks, 'done').length})` },
  ];
  return tabs.map(tab => (tab.key === activeKey ? `[${tab.label}]` : tab.label)).join(' · ');
}
module.exports = { renderTabs };
