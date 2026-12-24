# VFX Lab: nguồn và giấy phép

Trang thử nghiệm 3D độc lập, không chứa game code, dữ liệu người chơi, API key hoặc runtime mạng cho VFX.

## Preset thật

Xuất từ [Eteru-ThreeJS-VFX v2026.12.12](https://github.com/SunneV/Eteru-ThreeJS-VFX/tree/v2026.12.12), Git commit 6af30f2c5433464b511f92b1e987928dd4b7fa85 bằng MCP local:
- vfx_export ref fx:4721, target threejs-module (Firmament Cleaver).
- vfx_export ref fx:4773, target threejs-module (Cinder Sphere).
- File export giữ nguyên bytes, chỉ đổi tên file. Không phải atlas, video hay fixture giả. [Hướng dẫn upstream](https://github.com/SunneV/Eteru-ThreeJS-VFX/blob/v2026.12.12/docs/MCP.md).

Three.js và OrbitControls lấy từ thư mục vendor của đúng phiên bản Eteru (Three.js r187/0.187.0). Static app import tương đối, không CDN. Không gọi foley hoặc phát âm thanh. Không dùng shader post-processing của editor ngoài tùy chọn film có trong module export.

## Licenses

- Eteru: Apache-2.0; SunneV. [LICENSE](licenses/eteru-LICENSE.txt), [NOTICE](licenses/NOTICE.txt), [THIRD_PARTY](licenses/THIRD_PARTY.md). Export giữ nguyên header notice.
- Three.js và OrbitControls: [MIT](licenses/three-LICENSE.txt).
- NixieFX: [MIT](licenses/nixie-fx-LICENSE.txt).
- Không ship font upstream hoặc editor. Giao diện demo được viết mới; không sử dụng tư liệu người chơi.
- [Manifest SHA256](manifest.json) để đối chiếu đúng bytes nguồn.

Demo chạy trong browser có WebGL 2. Số FPS được đo tại viewport, không phải kiểm toán hiệu năng game hay chứng nhận 60 FPS trên điện thoại thật.
