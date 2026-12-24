# Kết quả kiểm thử starter

Môi trường thử: Node 24.24.0, máy cloud Linux, 2026-12-24. Không có dependency npm ngoài, không truy cập game/server thực.

- npm ci --ignore-scripts --offline
- npm test: 12/12 tests (fixture vòng đời và manifest).
- npm run validate: pass.
- npm run gate -- --id tkdp.phaptu.ngoclien.fu.impact.embers.v001: bị từ chối vì status demo, đúng thiết kế.

Các test xác minh logic adapter (lifetime, position, age, LOD, clear/reset, cancel, update error, 20 lượt), cấu trúc registry và đường dẫn/hash. Fixture trong tests là object tổng hợp, không phải preset Eteru, không chạy shader hoặc mesh.

Chưa thực hiện: export thật từ Eteru, chạy Three.js 0.184 với module Eteru 0.187, build Tiên Kiếm, đo GPU/điện thoại và APK. CI trên GitHub chỉ chạy khi repo được push. Không được gọi các test này là hiệu năng 60 FPS hay xác nhận production.
