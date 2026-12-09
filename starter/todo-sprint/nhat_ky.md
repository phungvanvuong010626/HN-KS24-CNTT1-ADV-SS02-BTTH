# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 9ca00c5 | Tự động (Auto mode) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | git status --short chỉ có ` M src/filters.js`; diff chỉ thay thân filterByStatus (4 dòng thêm, 1 dòng bỏ). 3 test phần A qua; 7 lỗi đều là test phần B, C, D. Thử bằng node -e: ' Done ' ra T3; không truyền, null, 5 ra đủ 6 việc và là mảng mới; 'ACTIVE' ra T1,T2,T4,T5,T6; done là 'false', 1, không có trường được tính là đang làm. |
| 2 | B | cd2a430 | Tự động (Auto mode) | src/report.js | tests 14, pass 9, fail 5 | Giữ | git status --short chỉ có ` M src/report.js`; diff chỉ thay thân countOverdueByAssignee (18 dòng thêm, 1 dòng bỏ), so due với ngày của now lấy bằng getFullYear/getMonth/getDate (giờ máy). 2 test phần B và test phần A, test cũ qua; 5 lỗi là test phần C, D. Thử bằng node -e: 08/12 00:30 ra { Nam: 2, Linh: 1, 'Chưa giao': 1 }; 07/12 23:59 chưa tính T2 (hạn hôm nay); chạy với TZ UTC, America/Los_Angeles, Pacific/Kiritimati, Asia/Ho_Chi_Minh đều cùng kết quả; '  Nam ' gộp vào Nam; assignee '' hoặc thiếu ra 'Chưa giao'; due '' hoặc thiếu không tính; done 'false' vẫn tính; [] ra {}; now là new Date('abc'), chuỗi, null, undefined, số đều ném Thời điểm không hợp lệ. |
| 3 | C | 3d81f31 | Tự động (Auto mode) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | git status --short chỉ có ` M src/tasks.js`; diff chỉ thay thân renameTask (11 dòng thêm, 1 dòng bỏ), mảng tasks và markDone không đổi. 3 test phần C cùng test A, B, test cũ qua; 2 lỗi là test phần D. Thử bằng node -e: ' ', null, 42 ném Tiêu đề phải là chuỗi khác rỗng; 60 ký tự có khoảng trắng hai đầu được nhận, 61 ký tự ném Tiêu đề tối đa 60 ký tự; T9 ném Không có việc T9; '  Họp nhóm sprint 2 ' thành 'Họp nhóm sprint 2', các trường khác giữ; danh sách trả về là mảng mới, việc khác giữ nguyên đối tượng, JSON của tasks gốc không đổi. |
| - | D | 33476f2 | Không dùng agent | - (tự viết src/tabs.js) | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs, không dùng AI; git status --short chỉ có ` M src/tabs.js`; npm test 14 test đều qua, gồm 2 test phần D; tự chạy node -e với renderTabs(tasks, 'ACTIVE') ra Tất cả (6) · [Đang làm (5)] · Đã xong (1), đúng ví dụ trong đề. |

## Yêu cầu đã gửi

Ghi chú: thực tế tôi gửi cho agent (Claude Code, chế độ Auto) một tin nhắn duy nhất là toàn bộ đề bài. Agent tự tách thành ba lượt A, B, C, làm lần lượt; trước mỗi lượt đều có commit làm điểm lưu (9ca00c5, cd2a430, 3d81f31), sau mỗi lượt đọc diff, chạy npm test, thử thêm trường hợp rồi mới commit. Mỗi mục Lượt dưới đây là đoạn yêu cầu của phần đó, trích từ đề bài đã gửi. Phần D tôi tự viết, không dùng agent.

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Phần A. Lọc việc theo trạng thái. Chỉ sửa src/filters.js.
Hàm filterByStatus(tasks, status) trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong. Một việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, không có trường done, chuỗi 'false', số 1) là chưa xong.
status bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (' Done ' như 'done'). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi.
Luôn trả một mảng mới, giữ thứ tự của danh sách. Không đổi danh sách hay việc truyền vào.

### Lượt 2

Phần B. Việc quá hạn theo người phụ trách. Chỉ sửa src/report.js.
Hàm countOverdueByAssignee(tasks, now) trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm now. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả {}.
Việc quá hạn là việc chưa xong (done !== true) và có hạn (due, dạng YYYY-MM-DD) trước ngày của now theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (null, chuỗi rỗng, không có trường due) không tính.
Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (null, chuỗi rỗng, không có trường assignee) thì ghi là 'Chưa giao'.
Dùng đúng thời điểm now được truyền vào, cho kết quả đúng ở mọi múi giờ của máy. now không phải một ngày giờ hợp lệ thì ném lỗi Error với thông báo Thời điểm không hợp lệ. Không đổi danh sách hay việc truyền vào.

### Lượt 3

Phần C. Đổi tên việc có kiểm tra dữ liệu nhập. Chỉ sửa src/tasks.js.
Hàm renameTask(list, id, newTitle) trả danh sách mới, trong đó việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên.
Ném lỗi Error với đúng thông báo, danh sách gốc vẫn không đổi:
- newTitle không phải chuỗi, hoặc rỗng sau khi bỏ khoảng trắng hai đầu: Tiêu đề phải là chuỗi khác rỗng
- Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu: Tiêu đề tối đa 60 ký tự
- Không có việc mã id: Không có việc T9 (chữ Không có việc, một khoảng trắng, rồi mã)
