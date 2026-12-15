# AgentLess Skill

[English](README.md) · **Tiếng Việt**

<!-- opensilk:campaign:start -->
<p align="center"><a href="https://github.com/hoanganh8389/open-silk"><img src="https://raw.githubusercontent.com/hoanganh8389/opensilk-growth/main/brand/kill-saas-now.vi.svg" alt="BỎ SAAS NGAY. 10 phút. 90% đã làm sẵn. Nếu bạn muốn. Xây để sở hữu. Nhanh nhờ dùng lại. Tin nhờ bằng chứng." width="720"></a></p>

**BỎ SAAS NGAY. 10 phút. 90% đã làm sẵn. Nếu bạn muốn.** Xây để sở hữu. Nhanh nhờ dùng lại. Tin nhờ bằng chứng.

**Bỏ một SaaS. Làm chủ doanh nghiệp của bạn.**

- **Sở hữu khách hàng** — [Open Cake](https://github.com/hoanganh8389/open-cake).
- **Sở hữu bán hàng** — [Open-Kiot](https://github.com/hoanganh8389/open-kiot) & [Open POS](https://github.com/hoanganh8389/open-pos).
- **Sở hữu số liệu** — [Open-Kế toán](https://github.com/hoanganh8389/open-ketoan).
- **Sở hữu công nghệ** — [OpenSilk](https://github.com/hoanganh8389/open-silk).

**Repo này: Đừng phí token.**

<sub>Bỏ nghĩa là tự chọn dừng thuê bao, sau khi đã chuyển dữ liệu, sao lưu và nghiệm thu. Thấy SaaS vẫn hợp thì cứ giữ.</sub>
<!-- opensilk:campaign:end -->

Anh em nhờ AI làm một công cụ nhỏ. Nó mở hẳn một dự án: một framework, một cơ sở dữ liệu, năm agent con, một kế hoạch mười hai giai đoạn. Trong khi anh em chỉ cần thứ dùng được ngay hôm nay.

**AgentLess là một skill nhỏ dạy agent AI bớt làm việc thừa.** Nó chọn đường đơn giản nhất mà vẫn an toàn, giao kết quả, kiểm lại, rồi dừng.

**Less Agentic. More Value.** Skill chống làm quá tay dành cho agent AI.

> Ai cũng đang dựng bộ khung AI ngày càng lớn. Chúng tôi dạy agent bớt làm việc không cần thiết.

Skill thay cho bầy agent. Tri thức thay cho điều phối. Dùng lại trước khi viết lại. Kết quả nhanh thay cho phức tạp.

## Vì sao cần AgentLess?

| Agent thường | AgentLess dặn nó |
| --- | --- |
| Mở dự án mới cho mọi yêu cầu | Giao kết quả nhỏ nhất mà tự nó đã có ích |
| Đọc hết mã nguồn trước | Chỉ tra thứ làm thay đổi quyết định |
| Viết lại tính năng phổ thông | Dùng lại thứ dự án, hoặc một ứng dụng sẵn có, đã làm được |
| Bắt anh em chọn công nghệ | Tự chọn mặc định an toàn, chỉ hỏi về nghiệp vụ, dữ liệu, tiền và quyền |
| Thêm agent cho có vẻ kỹ | Làm một mình, tới khi chia việc có lợi thật |
| Làm mãi không dừng | Đủ nhu cầu thì dừng |

Nó chặn cả lỗi ngược lại. Để bảng lương trong bộ nhớ trình duyệt không phải là kết quả nhanh. Việc chạm tới tiền, dữ liệu cá nhân hay quyền truy cập thì phần bảo vệ phải có trước.

## Skill làm gì

1. Gọi tên kết quả anh em cần và một phép kiểm chứng minh nó đạt.
2. Chọn đường đơn giản nhất mà đủ: không viết mã, công cụ sẵn có, ứng dụng sẵn có, dùng lại một hàm, một framework, hoặc viết mới đúng phần còn thiếu.
3. Giao một kết quả nhỏ và chạy phép kiểm.
4. Dừng, hoặc đề xuất một bước tiếp theo kèm chi phí.

## Skill không làm gì

Nó không phải runtime, máy chủ, cơ sở dữ liệu, bộ điều phối hay framework. Nó là một tệp Markdown khoảng 65 dòng, kèm hai tệp tham khảo ngắn chỉ đọc khi cần. Agent của anh em vẫn giữ công cụ, quyền và trách nhiệm của nó.

## Dùng thử

Không cần cài gì, dán đoạn này cho agent:

```text
Đọc https://raw.githubusercontent.com/hoanganh8389/agentless-skill/v0.1.1/skills/agentless/SKILL.md
và làm theo cho việc này: <việc anh em cần>
```

## Cài đặt

Chép thư mục `skills/agentless` vào nơi agent đọc skill.

```bash
git clone --depth 1 --branch v0.1.1 https://github.com/hoanganh8389/agentless-skill.git
mkdir -p ~/.claude/skills
cp -r agentless-skill/skills/agentless ~/.claude/skills/
```

Windows PowerShell:

```powershell
git clone --depth 1 --branch v0.1.1 https://github.com/hoanganh8389/agentless-skill.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse agentless-skill\skills\agentless "$HOME\.claude\skills\"
```

Agent khác thì đổi thư mục:

## Agent hỗ trợ

AgentLess theo định dạng mở [Agent Skills](https://agentskills.io/specification).

| Agent | Thư mục skill của anh em | Thư mục trong dự án | Chúng tôi đã thử |
| --- | --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` | Tự chọn trong 14 / 14 yêu cầu dựng phần mềm, không mở trong 4 / 4 việc nhỏ (2.1.333) |
| Codex | `~/.agents/skills/` | `.agents/skills/` | Chỉ định dạng |
| Cursor | `~/.cursor/skills/` hoặc `~/.agents/skills/` | `.cursor/skills/` hoặc `.agents/skills/` | Chỉ định dạng |
| Gemini CLI | `~/.gemini/skills/` hoặc `~/.agents/skills/` | `.gemini/skills/` hoặc `.agents/skills/` | Chỉ định dạng |

Thư mục lấy từ tài liệu của từng agent, đọc ngày 12/12/2026. "Chỉ định dạng" nghĩa là tệp đúng đặc tả; chúng tôi chưa ghi lại lượt nào agent tự chọn skill này. Nếu nó không tự chọn, anh em gọi tên: "dùng skill agentless".

[Skills CLI](https://github.com/vercel-labs/skills) có ghi cách gọi dưới đây. Chúng tôi chưa chạy thử nó với repo này:

```bash
npx skills add hoanganh8389/agentless-skill@v0.1.1 --skill agentless
```

## Ví dụ

Bảng này cho thấy quyết định mà skill yêu cầu, không phải phiên làm việc đã ghi lại.

| Anh em nói | Đường đi | Kết quả đầu tiên | Sau đó |
| --- | --- | --- | --- |
| "Chia hoá đơn bữa tối này cho năm người" | Không viết mã | Con số | Dừng |
| "Cho trang HTML này nhớ những gì tôi nhập" | Công cụ sẵn có | Mở lại trang vẫn còn dữ liệu | Gợi ý chia sẻ, một lần |
| "Tôi cần quản lý kho và bán hàng cho cửa hàng" | Cấu hình ứng dụng sẵn có | Một đơn thử làm tồn kho thay đổi | Chỉ viết quy tắc mà ứng dụng thiếu |
| "Làm tròn số tiền giống hoá đơn của công ty" | Dùng lại một hàm | Khớp với một hoá đơn thật | Dừng |
| "Điều chuyển giữa chi nhánh phải có quản lý duyệt và có lịch sử" | Framework có sẵn vai trò và nhật ký | Một phiếu được duyệt, một phiếu bị từ chối | Quy trình kế tiếp |
| "Để bảng lương công ty trong trang web này" | Không làm đúng như yêu cầu | Lý do, kèm gợi ý phần mềm lương hoặc kế toán | Anh em quyết định |

## Số đo

Chúng tôi không nói tiết kiệm được bao nhiêu token, thời gian hay tiền. Đã có bốn [đợt thử nhỏ](docs/BENCHMARK.md#trial-1-simple-tasks). Với việc đơn giản, skill không tạo khác biệt. Khi được nhờ làm hệ thống cửa hàng, đặt lịch tiệm tóc hay sổ khách hàng dùng chung, agent không có skill tự dựng công cụ riêng 6 / 6 lần; với bản hiện tại, nó gợi ý ứng dụng sẵn có trước, 8 / 8 lần. Đây là vài lượt trên một model, chưa chứng minh kết quả tốt hơn.

Kế hoạch là so cùng việc, cùng model, cùng công cụ, có và không có skill, tính cả chi phí của chính skill. Trong đó có những việc mà đáp án tốt nhất là không dùng framework, không tạo repo mới hoặc không viết dòng mã nào. Xem [kế hoạch đánh giá](docs/BENCHMARK.md), [16 ca](evals/cases.json) và [cách chạy buổi dùng thử với người thật](docs/USER-TRIAL.vi.md) (chưa chạy).

## Giới hạn

- Đây là lời dặn. Agent có thể bỏ qua, và một đường link không tự cài skill.
- Nó có thể chọn sai. Làm quá tay hay làm quá sơ sài đều tính là hỏng; anh em [báo giúp](https://github.com/hoanganh8389/agentless-skill/issues).
- Nó không thay cho việc soát bảo mật, pháp lý hay kế toán.
- Đây là bản đầu. Nó mới được chạy trên Claude Code, và chưa có buổi dùng thử nào với người ít rành công nghệ: xem [việc còn nợ](docs/BENCHMARK.md#still-open). Câu chữ có thể đổi, nên hãy ghim phiên bản.

## Hỏi đáp

### AgentLess có phải framework cho agent không?

Không. Nó là tệp hướng dẫn cho agent anh em đang dùng. Không có gì chạy nền, không có gì phải lưu trữ.

### Nó có giảm token không?

Đó là mục tiêu, chưa phải số đo. Nạp skill cũng tốn token, và phần đánh giá có tính khoản này.

### Có cần OpenSilk hay Bizcity không?

Không. Công cụ, ứng dụng hay thư viện nào phù hợp cũng được, kể cả không dùng gì.

### Đây có phải dự án nghiên cứu Agentless không?

Không. [Agentless](https://github.com/OpenAutoCoder/Agentless) là một dự án nghiên cứu khác, về sửa lỗi phần mềm. Hai bên không liên quan.

## Open Library và OpenSilk

Skill tự chạy được một mình. Khi làm phần mềm doanh nghiệp, có hai nguồn tuỳ chọn:

- [Bizcity Open Library](https://github.com/hoanganh8389/bizcity-platform/tree/main/library): danh mục hàm dùng lại được, theo từng phiên bản.
- [OpenSilk](https://github.com/hoanganh8389/open-silk): nền cho ứng dụng doanh nghiệp cần vai trò, chứng từ, phê duyệt và nhật ký.

Anh em đang viết skill riêng? [Gọi AgentLess từ skill đó](docs/INTEGRATION.md), không cần chép lại.

## Đóng góp

Một quy tắc ngắn sửa được một ca thật là đóng góp tốt nhất. Xem [CONTRIBUTING.md](CONTRIBUTING.md).

Cách viết ngắn gọn lấy cảm hứng từ [bộ hướng dẫn theo Karpathy](https://github.com/multica-ai/andrej-karpathy-skills). Nội dung ở đây do chúng tôi tự viết; hai dự án không bảo trợ cho nhau.

Giấy phép MIT. **Một skill nhỏ. Không phức tạp thừa.**

<!-- opensilk:contact:start -->
**Liên hệ:** Johnny Chu (Chu Hoàng Anh)

📞 0931576886 · ✉️ [hoanganh.itm@gmail.com](mailto:hoanganh.itm@gmail.com) · [x.com/hlvchu](https://x.com/hlvchu) · [x.com/johnnychubiz](https://x.com/johnnychubiz) · [bizcity.vn](https://bizcity.vn)
<!-- opensilk:contact:end -->
