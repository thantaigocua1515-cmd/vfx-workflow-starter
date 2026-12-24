# Báo cáo kiểm thử VFX (điền số liệu thật)

Effect ID:  
Game build SHA / asset hash / Three version:  
Tester, ngày, môi trường tách lập (không prod):  
Mẫu Eteru/tag/commit/project export thật:  
Test device, OS, browser/WebView, GPU, orientation, quality, DPR, độ phân giải:  
Điều kiện nhiệt/pin ban đầu và thời lượng thử:  

Mỗi profile chạy baseline và candidate cùng thiết bị, sau 3 warmup casts; ghi 20 cast trở lên. Thử đồng thời hai fighter, pause/skip/cancel, rematch và quay lại sảnh.

| Tier & profile | Version | FPS avg | p50/p95/p99 frame ms | Draw calls | Texture/Geometry counts before / after | GPU ms / heat / battery |
|---|---|---|---|---|---|---|
| High 60 | baseline | | | | | |
| High 60 | candidate | | | | | |
| Medium 60 | baseline | | | | | |
| Medium 60 | candidate | | | | | |
| Low 30 | baseline | | | | | |
| Low 30 | candidate | | | | | |

First-cast spike, khung đứng >100 ms, context loss, shader errors:  
Texture/geometry/cache sau 20 cast:   
Telegraph, impact, silhouette (ảnh 3 góc ở cả tier):  
Không thay damage, cooldown, hitbox, timing server; chứng cứ regression:  
Ngắt phụ thuộc VFX host/asset offline và bản web/APK thực:  
Kết quả thiết bị thật (không suy ra từ software renderer/emulation):  
Nguồn, giấy phép, notice, file sửa và provenance:  
Kết luận PASS / HOLD / FAIL; P95 regression %, feature flag/rollback:  

Ngưỡng đề xuất: 60/30 FPS target, avg >=57/>=29 và p95 <=18,5/35,5ms, không tăng p95 >10% trên cùng máy/tier. Nếu thiếu dữ liệu hoặc baseline đã không đạt, ghi N/A/HOLD; không điền số giả. CI không tự chứng minh các phép đo.
