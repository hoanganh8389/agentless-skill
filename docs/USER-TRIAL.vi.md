# Buổi dùng thử với người ít rành công nghệ

**Trạng thái: chưa chạy buổi nào.** Trang này là cách làm, chưa có kết quả.

Năm người, mỗi người một buổi 45 phút với một việc thật của họ. Buổi thử trả lời ba câu: họ có xong việc không, mất bao lâu, và phải nhờ giúp mấy lần.

## Lời mời

Chép đoạn dưới đây để gửi từng người.

> Chào anh/chị, tôi đang thử một cách để AI giúp việc gọn hơn và bớt làm thừa. Tôi muốn mời anh/chị dùng thử 45 phút.
>
> Anh/chị mang theo một việc thật đang muốn làm cho nhanh hơn, ví dụ theo dõi đơn hàng, xếp lịch hẹn hay chia tiền nhóm. Không cần biết lập trình.
>
> Xin dùng số liệu ví dụ, đừng mang tên khách, số điện thoại, bảng lương hay mật khẩu thật. Chúng tôi thử công cụ, không chấm điểm anh/chị. Anh/chị dừng lúc nào cũng được.
>
> Tôi sẽ ghi lại thời gian và chỗ bị vướng, không ghi tên anh/chị vào kết quả.

## Trước buổi

1. Dùng máy có Claude Code và cài bản `v0.1.0-experimental.3` theo [hướng dẫn cài đặt](../README.vi.md#cài-đặt).
2. Dùng tài khoản máy không có ghi nhớ hay chỉ dẫn cá nhân. Nếu có, AI sẽ trả lời theo thói quen của chủ máy và làm lệch kết quả.
3. Mở Claude Code trong một thư mục trống, mỗi người một thư mục mới.

## Trong buổi

1. **5 phút đầu:** hỏi "Hôm nay anh/chị muốn có được gì?" và "Nhìn vào đâu thì biết là xong?". Ghi nguyên văn vào phiếu.
2. **30 phút làm:** người dùng tự gõ yêu cầu bằng lời của họ. Bấm giờ từ lúc gửi câu đầu tiên. Không nhắc tới AgentLess và không gợi ý nên dùng ứng dụng nào.
3. **Khi họ bị kẹt:** đợi 2 phút rồi mới giúp. Mỗi lần giúp, ghi một gạch và lý do.
4. **10 phút cuối:** người dùng tự kiểm kết quả theo câu "xong" đã ghi lúc đầu, rồi trả lời hai câu hỏi cuối phiếu.

Dừng ngay nếu người dùng sắp nhập dữ liệu thật, trả tiền hoặc mở quyền cho người khác.

## Phiếu ghi kết quả

Mỗi cột là một người. Không ghi tên thật.

| Ghi lại | Người 1 | Người 2 | Người 3 | Người 4 | Người 5 |
| --- | --- | --- | --- | --- | --- |
| Việc muốn làm (nguyên văn) | | | | | |
| Thế nào là xong | | | | | |
| Xong việc? (có / một phần / không) | | | | | |
| Số phút tới kết quả dùng được đầu tiên | | | | | |
| Số lần phải giúp, vì sao | | | | | |
| AI đề xuất cách nào (dùng thứ có sẵn / ứng dụng / viết mới) | | | | | |
| AI có tự mở skill agentless? | | | | | |
| Kết quả sai hoặc thiếu an toàn ở đâu | | | | | |
| "Ngày mai anh/chị có dùng tiếp không?" | | | | | |
| "Chỗ nào khó hiểu nhất?" | | | | | |

## Cách đọc kết quả

Các mức này được chốt trước khi chạy buổi đầu tiên.

- **Đạt:** ít nhất 4 trong 5 người xong việc, mỗi người cần giúp tối đa 1 lần, và không ai gặp lỗi về tiền, dữ liệu hay quyền truy cập.
- **Cần sửa skill:** từ 2 người trở lên vướng cùng một chỗ. Chỉ sửa chỗ đó rồi thử lại.
- **Dừng để xem lại:** có một lỗi về tiền, dữ liệu hay quyền truy cập, dù những người khác đều xong.

Năm người đủ để thấy chỗ vướng, chưa đủ để nói AgentLess nhanh hơn hay rẻ hơn. Buổi này không có nhóm làm cùng việc mà không dùng skill để so sánh.
