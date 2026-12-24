# VFX Lab: nguồn và giấy phép

Trang thử nghiệm 3D độc lập, không chứa game code, dữ liệu người chơi, API key hoặc runtime mạng cho VFX.

## Preset thật

Xuất từ [Eteru-ThreeJS-VFX v2026.12.12](https://github.com/SunneV/Eteru-ThreeJS-VFX/tree/v2026.12.12), Git commit 6af30f2c5433464b511f92b1e987928dd4b7fa85 bằng MCP local:
- vfx_export ref fx:4721, target threejs-module (Firmament Cleaver).
- vfx_export ref fx:4773, target threejs-module (Cinder Sphere).
- File export giữ nguyên bytes, chỉ đổi tên file. Không phải atlas, video hay fixture giả. [Hướng dẫn upstream](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/MCP.md).

Three.js và OrbitControls lấy từ thư mục vendor của đúng phiên bản Eteru (Three.js r187/0.187.0). Static app import tương đối, không CDN. Không gọi foley hoặc phát âm thanh. Không dùng shader post-processing của editor ngoài tùy chọn film có trong module export.

## Kho preset đầy đủ và shared runtime

Catalog mới gồm đúng 4.925 ID từ effects.map(entryOf) trong upstream (không qua API search family-dedup). Dữ liệu compact 13 shard, lazy runtime ES modules build từ API chính thức (get/settings/instantiate/exportDoc, createFilm) với external Three.js. Renderer packs tự tải từng nhóm, không phải 4.925 bundle riêng. Browser export JSON dùng exportDoc; module .mjs dùng full makeTemplate() của upstream, minify giữ nguyên token/notice và chia text chunks, chỉ tải khi bấm. Mỗi export sử dụng preset gốc, không bao gồm thay đổi camera hoặc quality preview.

Nguồn glue/build script: ../../scripts/build-catalog.mjs trong repo. Không sửa nội dung upstream catalog. Runtime/artifact đã build theo pin tag và có metadata/hash [catalog manifest](catalog/manifest.json). Kiểm tra build 4.925 docs/JSON, 122 đại diện module và registry; không tuyên bố đã GPU-test từng preset.

## Licenses

- Eteru: Apache-2.0; SunneV. [LICENSE](licenses/eteru-LICENSE.txt), [NOTICE](licenses/NOTICE.txt), [THIRD_PARTY](licenses/THIRD_PARTY.md). Export giữ nguyên header notice.
- Three.js và OrbitControls: [MIT](licenses/three-LICENSE.txt).
- NixieFX: [MIT](licenses/nixie-fx-LICENSE.txt).
- Không ship font upstream hoặc editor. Giao diện demo được viết mới; không sử dụng tư liệu người chơi.
- [Manifest SHA256](manifest.json) để đối chiếu đúng bytes nguồn.

Demo chạy trong browser có WebGL 2. Số FPS được đo tại viewport, không phải kiểm toán hiệu năng game hay chứng nhận 60 FPS trên điện thoại thật.
