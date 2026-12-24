# Lưu trữ hiệu ứng

- Mỗi effect: assets/exports/<id>/project.json, effect.mjs, LICENSE-NOTICE.txt, QA.md.
- Tất cả file thật phải được xuất hoặc tạo hợp pháp với provenance, checksum SHA256 trên bytes chính xác, không dùng endpoint metadata để làm export giả. Giữ authoring files ngoài thư mục public của game.
- Cập nhật artifacts trong registry với kind, path tương đối đến root repo, sha256 64 ký tự hex. Dùng sha256sum <file> hoặc tương đương.
- Các kind cần cho verified: project-json, module-mjs, license-notice, qa-report. Không dùng chung một file/đường dẫn cho nhiều kind trong một hồ sơ. Hash không xác minh nguồn hợp pháp; kiểm thủ công vẫn bắt buộc.
- Trạng thái demo: minh họa chưa có export, artifacts phải rỗng, không claim test. draft: đang sản xuất. verified: có file, target Three chính xác, tất cả check đã được QA xác nhận. Release gate chỉ nhận verified.
- Manifest mẫu hiện không có export. Có thể copy entry làm draft; đổi ID/version, upstream và scope thật.
- Chỉ thêm asset tự sở hữu hoặc đã được phép dùng; đọc [THIRD_PARTY.md](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/THIRD_PARTY.md). Giữ notice header khi bundling/minify, thêm danh sách thông báo license trong game/APK. Code Apache-2.0 không cấp phép cho nội dung khác do người dùng nhập.

## Catalog đầy đủ không phải release registry

Chọn trong [VFX Lab](https://thantaigocua1515-cmd.github.io/vfx-workflow-starter/) với đúng ID và phiên bản. Danh mục chứa 4.925 preset nguồn; chỉ thêm bản xuất thực sự dùng vào assets/exports và registry với status draft. Khi cần module nhỏ theo kind, dùng MCP local. Không sao chép toàn bộ kho và template vào game/APK. Registry gate vẫn đòi hồ sơ QA từng hiệu ứng.
