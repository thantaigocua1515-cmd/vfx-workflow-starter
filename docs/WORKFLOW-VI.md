# Quy trình chuẩn sản xuất VFX

**Đường ống:** Brief → tìm preset → composition → export & registry → tương thích → tích hợp → profiling → QA → duyệt → release.

## 1 · Đặc tả / Designer + Gameplay Dev

Tạo BRIEF từ templates/BRIEF.md. Xác định hệ phái, skill ID, nhân vật/target, góc camera, tone màu, scale, thời lượng, điểm attach, nhịp anticipation/cast/travel/impact/recovery. Phân tách:

- **Gameplay cue:** phạm vi nguy hiểm, thời điểm va chạm, hướng phát; đọc được ở mọi quality. Không để shader quyết định logic.
- **Main visual:** vật thể có thể quan sát nhiều góc, mesh/ribbon/volume 3D, shader có độ sâu.
- **Decoration:** tia, tàn lửa, khói mỏng, glow, post; có thể giảm mạnh trên mobile. Sprite/atlas phẳng nếu thật sự phù hợp phụ trợ, không thay phần chính.
- **Animation:** lấy thời điểm từ state/animation event và combat event của game, không lấy timeline editor làm gameplay clock.

Chốt palette, độ sáng, điểm nhìn camera và mức FPS thiết bị đích. Gate A: brief được duyệt, ID không trùng, tham chiếu không vi phạm quyền.

## 2 · Khảo sát / VFX Designer

- Mở https://vfx.scode.pw/studio/ hoặc API danh mục công khai https://vfx.scode.pw/api. API GET hỗ trợ tra cứu metadata, không có bằng chứng là dịch vụ export/render từ xa. Không tự đoán endpoint, không gửi khóa.
- Chọn 2–3 ứng viên và lưu ID/seed/phiên bản/URL. Mẫu: #4721 Firmament Cleaver (xé không gian), #4773 Cinder Sphere (tàn lửa), #4820 Akai Ito (Huyết Ấn). Không bắt buộc sử dụng preset nguyên trạng.
- So sánh ở góc chính, góc ngang và khi quay quanh. Chọn đúng silhouette và nhịp, chỉnh màu và độ sáng tránh cháy bloom.
- Ưu tiên export 3D thực thay ảnh nền. Nếu chỉ cần hình tĩnh, icon hoặc vignette 2D, export PNG/sheet riêng.

### Kho đầy đủ trên GitHub Pages

Trong [VFX Lab](https://thantaigocua1515-cmd.github.io/vfx-workflow-starter/), có toàn bộ 4.925 ID/biến thể thực từ Eteru v2026.12.12, không gộp các biến thể theo family. Tìm theo ID, tên, kind/type, nguyên tố hoặc bảng màu, dùng bộ lọc/phân trang, chọn viewport 3D và chất lượng. Tải JSON gốc hoặc module .mjs độc lập từ exporter Eteru chính thức ngay trong browser. Thuật toán dựng renderer family dùng chung, không tạo trước 4.925 module riêng biệt.

Khi chọn một ứng viên, đưa đúng ID, tag, seed/palette và file export vào phiếu brief; chỉ tạo mục draft trong asset registry cho những effect cần ship. Catalog toàn bộ là thư viện sáng tác, không phải manifest các asset đã QA. Dùng local MCP tại upstream nếu cần bản .mjs nhỏ hơn theo renderer kind; không copy toàn bộ runtime/catalog vào APK game. Xem [workflow catalog](CATALOG-WORKFLOW.md).

Gate B: có 1 ứng viên với screenshot tham chiếu, ghi nhận giới hạn khi camera quay.

## 3 · Authoring: Studio hoặc MCP cục bộ

**Studio:** thêm preset/block/mini vào composition, keyframe transform, seed, màu, timing. Tách các lớp theo chức năng; đặt ngắn quãng recovery. Lưu JSON định kỳ vì My FX là lưu theo trình duyệt. Không cho camera, actor, toàn stage hoặc hậu kỳ của editor đè lên camera/fighter/renderer game. Export riêng một effect hoặc composition đã bỏ phần stage, camera và actor không cần.

**Tự động hóa nếu đã cài môi trường:** checkout đúng tag v2026.12.12 từ [upstream](https://github.com/SunneV/Eteru-ThreeJS-VFX/tree/v2026.12.12), cài npm theo lockfile của upstream, chạy local MCP theo [tài liệu](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/MCP.md). MCP local không phải mặc định được kết nối trên host. Không yêu cầu cấp quyền ghi dự án hoặc công bố effect để khảo sát.

Node 20+ cho upstream, chạy node mcp/server.mjs qua stdio trong môi trường local. Ví dụ tool vfx_export với {ref:'fx:4721',target:'threejs-module'} hoặc target 'json-project', lấy file từ VFX_WORKSPACE/exports theo tài liệu. Đây là route tùy chọn upstream, chưa được chạy thử trong starter; không gọi endpoint REST đoán mò.

Dùng các khả năng đã được upstream mô tả:
- vfx_schema để biết cấu trúc; vfx_edit/vfx_gizmo chỉnh bản nháp; vfx_variants để so phiên bản.
- vfx_profile ở các mốc anticipation/impact/recovery; vfx_optimize đề xuất giảm hạt phụ với kiểm tra hình.
- vfx_review/vfx_compare xem frame; export theo tài liệu và kiểm xuất thật trước tích hợp.

Gate C: hình ảnh đạt phong cách, effect không vô tình chứa nhân vật, đèn, camera, stage thừa. Preset dùng trong game cần kiểm cả license/provenance của nguyên liệu ngoài dự án.

## 4 · Export & registry / Asset Pipeline

Tên ID cố định: game.class.hero.skill.layer.vNNN, ví dụ tkdp.phaptu.ngoclien.fu.impact.embers.v001. Khi chỉnh đáng kể, tạo v002 không ghi đè bản verified. Tạo hồ sơ riêng tại assets/exports/<id>/.

- project.json: file editor xuất thật, chỉnh lại được.
- effect.mjs: file Three.js export thật, module dựa vào Three của host.
- LICENSE-NOTICE.txt: giữ license/NOTICE/header, nguồn + thay đổi; kiểm quyền tư liệu phụ thêm.
- QA.md: bằng chứng kiểm thử. Screenshot/video benchmark cần lưu đúng phiên bản.
- Manifest: ID, trạng thái demo/draft/verified, upstream tag/ID, duration/trigger/cue/attach/lod, artifact path + SHA256, host version và cờ kiểm thử sau khi có chứng cứ.

Không dùng JSON metadata API làm .mjs, không đổi đuôi file, không tạo export giả. File JSON của editor là bản tác giả chứ không tự là runtime. Bản xuất atlas của Unity URP, Godot 4, Unreal hoặc Bevy là chuyển động đã bake; Babylon.js cần pipeline riêng. Không coi các bản atlas là vật thể 3D tương đương. Đối chiếu effect.json.source phải là 'WebGL 2' nếu duyệt atlas theo fidelity 3D; Canvas 2D fallback phải được ghi rõ dạng đơn giản, kiểm frame metadata thực tế.

Gate D: npm run validate không lỗi; hồ sơ demo/draft không đủ điều kiện release.

## 5 · Tích hợp / Engine Dev

1. Cố định engine phiên bản. Tiên Kiếm dùng Three 0.184.0, Eteru export mục tiêu 0.187.0. Tạo nhánh/sandbox, kiểm import và một effect đại diện trên 0.184.0 trước. Nếu lỗi thì port riêng hoặc thử nâng trong một nhánh độc lập và chạy regression. Chỉ dùng một Three trong bundle; không nạp hai phiên bản hoặc tự nâng main.
2. Kiểm mã export, dependency và tài nguyên: chỉ static/local imports, không request runtime đến host VFX; không execute export chưa duyệt trong môi trường có credential. Giữ header ghi công. Đóng gói module với Vite. Upstream template có thể chứa toàn renderer trong mỗi .mjs; đo byte bundle thực tế, tránh import eager hàng chục preset, lazy load/cached theo màn hoặc hệ phái tại lúc chuẩn bị trận (không fetch từ host VFX). Pin bản và prewarm shader khi tải trận nếu profiling cho thấy khựng lần đầu.
3. Integrate bằng src/eteru-adapter.mjs: mỗi effect instance là một group, gắn transform từ world/local/bone đúng quy ước Y-up/scale của game. Đồng bộ update bằng age (seconds), không delta nhầm, không Date.now() độc lập với hitstop/pause. Mỗi cast có instance riêng. Hủy khỏi scene và dispose đúng một lần tại hết thời lượng, clear/reset, cancel, skip/replay hoặc lobby. Xử lý lỗi để giữ game hoạt động, fallback lớp hiện tại.
4. Hook tại combat event đã có (cast, trace, impact, hoàn tất/huỷ) hoặc animation marker chỉ mang nghĩa hiển thị. Không sửa công thức sát thương, bán kính, thời gian buff, RNG gameplay, server. Dấu hiệu báo đòn giữ rõ. Game điều khiển camera và bloom hiện có; không chạy cinematic film của export song song.
5. LOD Eteru 0–3 (0 cao nhất) có thể đổi mật độ hạt. Đặt High=0, Medium=1, Low=2 hoặc 3 cho lớp phụ; kiểm từng layer, giữ cue bắt buộc độc lập và thống nhất thời gian. Không dùng setDistance mặc định nếu đơn vị game khác. Cẩn thận chuyển LOD cấp phát emitter/cached GPU; đổi ở ranh giới cast hoặc prewarm, tránh churn giữa impact.
6. Với web/APK: mọi module và tài nguyên cục bộ trong build, không iframe editor, không phụ thuộc VFX host. Offline chỉ nói về render asset; tài khoản/PK online vẫn cần server. Kiểm build thật và request log không có phụ thuộc VFX host.

### Riêng release Tiên Kiếm
Đưa .mjs vào source/game/src/vfx/imported/ và import qua Vite; không thả .mjs/authoring JSON/PNG vào dist/public một cách ngầm định. Bản build có whitelist MIME và restore-assets chỉ chấp nhận nhóm asset hiện có. Nếu cần định dạng mới trong public, có PR riêng sửa quy tắc restore/release và kiểm package. Source JSON/manifest giữ ở thư mục authoring ngoài public. Dùng declaration .d.mts hoặc wrapper TypeScript; codebase đang strict, noUnused và dùng moduleResolution Bundler. Không lấy thư mục thử làm web root, không trỏ test vào VPS production.

Gate E: module thực chạy trong game test ở phiên bản đích, các trạng thái/logic cũ không đổi, reset/cancel/lỗi không rò tài nguyên.

## 6 · Tối ưu và kiểm thử / QA + Engine Dev

### Đo A/B trên cùng bản game, cùng máy, cùng cảnh
- Baseline hiệu ứng cũ ↔ bản mới, dùng cùng animation, target, camera, seed, DPR, quality, nhiệt độ bắt đầu. Warmup ít nhất 3 cast; ghi riêng first-cast.
- Mỗi biến thể/tier: 20 cast, cả dọc/ngang, tái đấu và trở về sảnh. Đo hai người tung chiêu đồng thời; skip cutscene, mất target, pause/resume, vào background/foreground, ngắt phần kết nối VFX host.
- Dùng frame time p50/p95/p99, FPS trung bình, draw calls/triangles, GPU timer nếu hỗ trợ, overdraw và texture/geometry count. Dàn cảnh 10 phút hoặc dài hơn để quan sát nóng máy, pin và throttling. Nếu không có đo GPU/heap thật, ghi N/A, không suy diễn từ CPU.
- Dùng profiler Eteru để tìm overdraw, nhưng kết quả đồng bộ không phải sustained FPS. Dùng bộ bench game [README-VI](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/README-VI.txt) với Redis tạm riêng; không dùng account/DB thật.
- Đề xuất ngưỡng nghiệm thu (không phải số đã đo): target 60 FPS (16,67 ms), trung bình >=57 FPS và p95 <=18,5 ms; chế độ 30 FPS (33,33 ms) trung bình >=29 FPS và p95 <=35,5 ms. Không tăng p95 quá 10% so baseline cùng máy/tier; không frame đứng >100 ms trong lượt warm, không lỗi WebGL/context loss. Nếu baseline không đạt target, báo rõ và chọn budget thiết bị, không gắn nhãn 60 FPS.
- Sau 20 lần, count texture/geometry quay về baseline hoặc mức cache đã giải thích; không tăng liên tục, không còn effect/lửa/khói sau lobby; không thêm vòng lặp update hay shader compile dồn ở impact.
- Dấu hiệu báo đòn, animation, màu và silhouette phải đọc được ở Low; giảm lớp trang trí thay vì làm mờ toàn khung. Gold screenshot ba góc. Đo máy thật, không gọi viewport giả lập là hiệu năng điện thoại.

Gate F: báo cáo templates/QA-REPORT.md có build SHA, thông số máy, số liệu trước/sau, video ảnh chứng cứ và giới hạn. Các mục GPU/điện thoại chưa thử = chưa verified.

## 7 · Duyệt & release / Điều phối

- Stage branch, review code/provenance/license rồi npm test + npm run validate.
- Chỉ đổi trạng thái effect thành verified nếu cả Gate A–F có chứng cứ. npm run gate -- --id <effect-id> xác minh hồ sơ, không thay người review.
- CI starter chỉ kiểm test và manifest; không tự deploy game. Chạy lại kiểm thử tích hợp/build game trên staging trước khi xin duyệt production. Không đụng DB/Redis, không thay đổi APK cũ khi chưa được phép.
- Tạo tag/PR, giữ bản cũ dễ rollback và feature flag visual-only. Quay lui hiệu ứng không thay dữ liệu game.

## 8 · Phân công Gia Nô Team

| Thứ tự | Vai trò | Bàn giao |
|---|---|---|
| 1 | Lead/Điều phối | Brief, tiêu chuẩn, giới hạn; phân task |
| 2 | VFX Designer | 2–3 option, JSON export, preview đa góc |
| 3 | Technical Artist | Composition/LOD và profile cơ sở, module thật |
| 4 | Engine Developer | Import adapter, lifecycle, hook, staging build |
| 5 | QA/Performance | Kết quả A/B 20 cast, máy thật, regressions |
| 6 | Lead/Reviewer | Gate A–F, quyết định accept/iterate/reject |
| 7 | Release Engineer | PR/tag/CI/staging, chỉ release theo phạm vi được duyệt |

Tách rõ người làm và người review khi có thể. Không đánh dấu complete hoặc cam kết “AAA/60 FPS” chỉ dựa trên ảnh render hoặc test unit.
