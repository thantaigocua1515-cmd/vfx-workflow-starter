# VFX WORKFLOW STARTER
**Gia Nô team | Eteru → Three.js → Game-ready**  
Phiên bản 1.0 · Quy trình tiêu chuẩn cho game 3D, lấy Tiên Kiếm Đấu Pháp làm dự án minh họa.

## Dùng để làm gì?

Từ mô tả chiêu thức, chọn hoặc chỉnh hiệu ứng 3D trong [VFX Studio](https://vfx.scode.pw/studio/), lưu thông số, xuất module, tích hợp đúng nhịp, đo hiệu năng và kiểm duyệt trước khi đưa vào game. Không cần tải editor hay gọi API VFX mỗi lần tung chiêu.

**Trạng thái bộ starter:** có tài liệu, template manifest, adapter vòng đời, kiểm thử bằng fixture giả lập và CI. Chưa đính kèm file Eteru export thật; chưa nhúng vào Tiên Kiếm Đấu Pháp, chưa có phép đo GPU/điện thoại. Không phải game hoàn chỉnh hoặc runtime thay thế. Không có thay đổi nào vào repo game.

## Demo Live WebGL 2

[Mở VFX Lab trên GitHub Pages](https://thantaigocua1515-cmd.github.io/vfx-workflow-starter/) (khi Pages đã xuất bản). Toàn bộ **4.925 preset Eteru nguyên bản** của tag 2026.12.12 có thể tìm kiếm, lọc, xem 3D qua runtime dùng chung và tải JSON/.mjs từ exporter chính thức. Hai module xuất tối giản #4721 và #4773 trước đó vẫn được giữ. Viewport rộng, orbit, timeline, quality và thống kê trực tiếp. Mỗi preset cần QA trước khi xuất game; không mang cả catalog vào APK. Mã web tĩnh nằm tại [docs/index.html](docs/index.html). [Hướng dẫn catalog](docs/CATALOG-WORKFLOW.md) · [Provenance và giấy phép](docs/demo-assets/PROVENANCE.md). Đây là demo riêng; không phải build game hoặc chứng nhận FPS thiết bị.

## Bắt đầu

Yêu cầu Node.js 24.24.0 ([LTS](https://nodejs.org/en/blog/release/v24.24.0), bản CI ghim trong .node-version). Không có npm package runtime phụ thuộc trong starter; Three.js thuộc game đích.

    npm ci --ignore-scripts
    npm test
    npm run validate

Để kiểm tra hồ sơ của **một** effect đã hoàn thành:

    npm run gate -- --id tkdp.phaptu.ngoclien.fu.impact.embers.v001

ID minh họa đang ở trạng thái demo nên lệnh gate sẽ **thất bại đúng thiết kế**. Chỉ được đổi verified khi có dữ liệu xuất thật và QA thực tế. Gate kiểm cấu trúc, đường dẫn, checksum, cú pháp và khai báo bằng chứng; không tự chứng minh hiệu năng hay pháp lý.

## Tài liệu & cấu trúc

| File | Mục đích |
|---|---|
| [docs/WORKFLOW-VI.md](docs/WORKFLOW-VI.md) | SOP sản xuất, phân công Designer/Dev/QA |
| [docs/NGOC-LIEN-POC.md](docs/NGOC-LIEN-POC.md) | Bài thử đầu tiên cho Tiên Kiếm |
| [docs/GITHUB.md](docs/GITHUB.md) | Đưa starter lên GitHub; CI và gate |
| [assets/registry.json](assets/registry.json) | Manifest mẫu; demo, chưa có export thật |
| [assets/README.md](assets/README.md) | Quy ước lưu export, hash, provenance |
| [src/eteru-adapter.mjs](src/eteru-adapter.mjs) | Adapter dùng vòng lặp game, age và dispose |
| [src/eteru-adapter.d.mts](src/eteru-adapter.d.mts) | Declaration cho TypeScript |
| [scripts/validate-registry.mjs](scripts/validate-registry.mjs) | Kiểm manifest và release gate |
| [templates/BRIEF.md](templates/BRIEF.md) | Phiếu giao effect cho Designer |
| [templates/QA-REPORT.md](templates/QA-REPORT.md) | Cấu trúc báo cáo A/B và điện thoại thật |
| [docs/STARTER-TESTS.md](docs/STARTER-TESTS.md) | Kết quả test cục bộ của starter và giới hạn |
| [tests/](tests/) | Test lifecycle và gate với fixture tổng hợp |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | Validation, unit tests, gate tùy chọn cho PR/push |

## Quy tắc quan trọng

- VFX phải bám nhịp animation/cast/impact từ gameplay; không tự quyết sát thương, cooldown, vị trí trúng hay thắng thua.
- Module 3D sống là mặc định cho hiệu ứng chính; không lấy atlas/billboard phẳng thay thân phượng, kiếm, pháp tướng hoặc tuyệt kỹ AAA. Atlas chỉ phù hợp lớp phụ đã duyệt.
- Game hiện khóa Three.js 0.184.0; Eteru 2026.12.12 dùng 0.187.0. Chưa tương thích đến khi chạy thử thật.
- Không nhập toàn bộ editor, mở renderer thứ hai hay gọi requestAnimationFrame độc lập.
- Lưu nguồn JSON, module, giấy phép, số phiên bản, SHA256 và QA. Không công khai thiết kế hoặc tài nguyên game nếu chưa được duyệt.
- Giảm hạt trang trí/overdraw/bloom trước khi giảm chất lượng dấu hiệu báo đòn; giữ nguyên hitbox và nhịp PK.

## Nguồn đối chiếu

- [API tra cứu trên host](https://vfx.scode.pw/api) và [metadata mẫu](https://vfx.scode.pw/api/effects/4767).
- Eteru tag v2026.12.12: [Studio/export](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/STUDIO.md), [MCP](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/MCP.md), [profiling](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/PROFILING.md), [giấy phép và đầu ra](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/THIRD_PARTY.md).
- Tiên Kiếm: [package-lock](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/source/game/package-lock.json), [FxKit](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/source/game/src/vfx/FxKit.ts), [Combat](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/source/game/src/combat/Combat.ts), [QA](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/README-VI.txt).
- [Three.js ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html), [WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html).

Bộ starter là mã và tài liệu mới phục vụ dự án của Khang; không chứa mã hoặc tài nguyên render Eteru, không cấp giấy phép lại cho code/tư liệu bên thứ ba.
