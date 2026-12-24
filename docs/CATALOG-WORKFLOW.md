# Workflow thư viện 4.925 preset

Mở [Live VFX Lab](https://thantaigocua1515-cmd.github.io/vfx-workflow-starter/). Đây là thư viện **toàn bộ preset đã xuất bản**, không phải danh sách mini/block/scene bổ sung. Dữ liệu được tái tạo từ đúng Eteru v2026.12.12 (commit 6af30f2c5433464b511f92b1e987928dd4b7fa85).

1. Mở Thư viện preset (trên điện thoại là khung thu gọn), nhập ID như #4925 hoặc tên, type, kind, hex color/tag. Lọc loại/nguyên tố/họ màu, chuyển trang. ID thật luôn giữ nguyên; mỗi trang 12 kết quả.
2. Chọn preset để xem 3D. Preview dùng một WebGL2 renderer, nạp renderer pack theo nhu cầu, không video/iframe. Kéo xoay, zoom, pause/scrub, replay, đổi quality. Toàn màn hình để kiểm hiệu ứng; camera fit theo bounds CPU nếu có, nếu shader không cung cấp bounds hợp lệ thì dùng authored focus/fallback.
3. Tải **JSON** để lưu cấu hình gốc chỉnh được trong Eteru; **Module .mjs** dùng exporter chính thức với một complete template tải khi bấm. Đây là live effect, không atlas; module import Three.js peer 0.187.0. Full template khoảng 2,80 MB nên chỉ tải khi người dùng xuất. Hai export tối giản #4721, #4773 đã có sẵn từ MCP.
4. Nếu cần module tối giản theo renderer kind cho game, trong checkout upstream đã pin chạy Node 24, npm ci, rồi node mcp/server.mjs. Dùng tool vfx_export với {ref:"fx:4767",target:"threejs-module"} hoặc {ref:"fx:4767",target:"json-project"}; thay ID thật. [MCP guide](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/MCP.md). Đây là MCP local, không phải REST /api render/export trên host.
5. Chỉ nhập asset được chọn theo brief, lưu JSON + module + license/NOTICE/hash/provenance, đưa vào registry draft. Test tương thích host Three, gắn lifecycle đúng event, QA A/B và mobile thật trước khi verified. Xem [workflow chính](WORKFLOW-VI.md). Không ship full catalog/runtime editor vào APK.

## Tái lập catalog từ upstream

Trong thư mục tách biệt, clone đúng tag và xác minh SHA:

    git clone --depth 1 --branch v2026.12.12 https://github.com/SunneV/Eteru-ThreeJS-VFX.git eteru-2026.12.12
    cd eteru-2026.12.12
    git rev-parse HEAD
    npm ci --ignore-scripts
    cd /path/to/vfx-workflow-starter
    node scripts/build-catalog.mjs /path/to/eteru-2026.12.12 /path/to/new-catalog-output

Builder từ chối commit khác pin và thư mục output đã tồn tại. So sánh output với docs/demo-assets/catalog, thay thế có kiểm tra trong nhánh riêng. Runtime bundle là shared ESM chunks, external three dùng vendor 0.187.0; template official chia text chunk chỉ dùng khi export. Giữ giấy phép upstream.

## Phạm vi kiểm tra

Builder đã resolve/validate và xuất JSON 4.925/4.925 doc; 867 là composition. Tạo module .mjs kiểm cấu hình thay token cho 122 đại diện loại renderer + level, load registry kinds liên quan thành công. Không render 4.925 preset trên GPU trong builder; browser smoke và render performance là kiểm tra riêng. Cần test trên máy thật trước khi đưa vào game.

### QA browser trên bản catalog này

Kiểm thử browser WebGL 2 bằng Chromium/SwiftShader (software renderer) trên staging: preset #1, #2 (composition), #4721, #4767, #4773, #4925 đều tạo frame/render stats; tìm kiếm đầu/cuối catalog, bộ lọc element/palette, chuyển preset, phát lại, quality, mobile drawer và tải JSON/.mjs thật đều thành công. JSON #2 giữ ID 2; module tải về giữ notice, không còn placeholder và vượt kiểm cú pháp.

| Viewport thử | Khung canvas thường | Toàn màn hình |
|---|---:|---:|
| 1440×900 | 1030×585 | 1440×718 |
| 375×667 | 357×394 | 375×495 |
| 390×844 | 372×498 | — |
| 844×390 (ngang) | 826×269 | 844×229 |

Không phát hiện overflow ngang, lỗi JavaScript/console/HTTP, request hỏng hoặc request ra ngoài trong các lượt kiểm. Kiểm thử không đo FPS điện thoại thật. Với một số hiệu ứng shader-displaced lớn (ví dụ #4767 giữa timeline), biên hình có thể mở rộng ngoài bounds CPU tại thời điểm fit; dùng zoom out bằng cuộn/chụm, rồi nút Góc máy để trở về khung ban đầu. Không coi mọi thời điểm của mọi preset đã được kiểm đủ.

CI/unit tests cục bộ: 19/19, gồm kiểm API runtime bundle đã build resolve/export JSON đủ 4.925 preset, nạp renderer đại diện, hash/cấu trúc/giấy phép và lifecycle adapter.
