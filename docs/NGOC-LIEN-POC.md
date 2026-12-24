# Bài thử: Ngọc Liên · Cửu Thiên Phượng Vũ (Pháp Tu)

## Mục tiêu và phạm vi

Thử thay một lớp **tàn lửa/embers ở impact** bằng composition export từ Eteru. Không thay phượng 3D chính, skill animation, pháp trận, hitbox, sát thương, camera hoặc timing network. Giữ lớp telegraph và các phản hồi gameplay gốc. Đây là bài thử thiết kế; chưa có export hay build tích hợp thực tế.

- Effect ID: tkdp.phaptu.ngoclien.fu.impact.embers.v001
- Nguồn tham khảo: [Cinder Sphere #4773](https://vfx.scode.pw/studio/?fx=4773). Chỉ tách lớp tàn lửa; không dùng cả quả cầu nếu phá silhouette.
- Bảng màu: theo palette hiện hành của Ngọc Liên; thử vàng/trắng nóng, cam đỏ ở viền, ít khói, không cháy sáng.
- Thời lượng đề xuất 0,9 s từ impact. Không dùng nhịp gốc của preset để tự kích hoạt đòn.
- Anchor: tọa độ impact thật của projectile, không khóa theo màn hình; dùng game world scale. Camera phải xoay được.
- High LOD 0, Medium 1, Low 2/3 hoặc giữ layer cũ nếu không phù hợp. Telegraph giữ nguyên mọi level.

## Hook thật trong baseline đã đọc

Game dùng [Combat.ts](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/source/game/src/combat/Combat.ts) cho fU. Khi cast gọi playClip('fU', 2.9). Sau khoảng 1,45 s hiện phượng, sau khoảng 2,2 s projectile lao xuống. Điểm phát lớp impact phụ là **onEnd của projectile phượng chính**, không phải onEnd từng meteor. Thời điểm rơi phụ thuộc đường bay/server state hiện tại; đừng hardcode 2,9 s làm trigger impact. Giữ nguyên mọi lệnh damage, hitstop và server.

[FxKit.ts](https://github.com/thantaigocua1515-cmd/tien-kiem-dau-phap/blob/main/source/game/src/vfx/FxKit.ts) có spawn({obj, life, tick, end}), tick nhận age và clear tháo obj rồi gọi end. Adapter starter tận dụng đúng surface. Không tạo timer độc lập.

## Thao tác thực hiện

1. Nhánh thử feature/vfx-ngoclien-impact. Dựng baseline tách lập. Ghi SHA game, Three version và build.
2. Trong Studio, chọn #4773, tắt lớp lõi/quả cầu không dùng, giữ tàn lửa ngắn, thêm chuyển động 3D nếu cần. Preview 3 góc, chỉnh color và LOD. Export project.json và effect.mjs thực tế; lưu đúng manifest với hash.
3. Copy module đã duyệt vào source/game/src/vfx/imported/ trên nhánh test; authoring JSON ngoài public. Import factory createEffect; thêm declaration phù hợp nếu module không cung cấp type. Dùng adapter starter trong client, Vite bundle local, không sửa quy tắc release ngầm.
4. Tạo visual-only flag; với layer trang trí thay thế, chọn một trong old/new. Nếu import/create/render lỗi, giữ hiệu ứng cũ. Không cộng toàn bộ lớp xuất mới lên mọi lớp cũ. Không gọi phần film của Eteru; vẫn dùng renderer và bloom game.
5. Tại onEnd chính của phoenix projectile, phát effect tại target thực (theo cùng điểm impact hiện có); giữ toàn bộ lệnh damage, camera, sound/hitstop/cue không đổi. Tick age theo FxKit; khi clear/cancel hoặc hết 0,9s thì xoá.
6. Kiểm trên desktop/phone, 20 lần cast mỗi tier, concurrent, rematch/lobby, skip, pause/hitstop, orientation. Xác nhận lỗi effect không gây mất dấu hiệu vùng trúng. Ghi report baseline/new, không claim target FPS nếu chưa đo máy thật.

## Pseudocode (không phải patch đã chạy)

Sau khi có export thật, dùng đúng đường dẫn tương ứng. Chỉ ví dụ cách gọi adapter:

    import { spawnEteruLayer } from './imported/eteru-adapter.mjs'
    import { createEffect } from './imported/ngoc-lien-impact.effect.mjs'

    // Trong projectile onEnd của phượng chính. Không sửa hit/damage.
    const item = spawnEteruLayer({
      fx,
      createEffect,
      worldPosition: target.clone(),
      life: .9,
      quality: currentGraphicsTier, // nối với MobileGraphics thật khi tích hợp
      lod: {high: 0, medium: 1, low: 2},
      onError: () => { /* log giới hạn và chọn lớp tàn lửa cũ */ },
    });
    // nếu không tạo được effect, giữ layer cũ; nếu update thất bại,
    // hook onError cần phục hồi hợp lý mà không phát lại damage.

Adapter nhận world-to-local thông qua FxKit group. Hãy kiểm mapping scale, Y up, origin, animation event local/remote, Three version và fallback, tránh phát hai lần cùng một impact. Nếu sao chép code vào game, verify toàn bộ import/type bằng build thật.

**Đích nghiệm thu:** style đẹp và rõ trong combat, không phủ hết nhân vật, không làm đổi gameplay, không rò tài nguyên, chạy trong build web/APK (VFX asset offline) và đạt tiêu chí trong WORKFLOW-VI.md. Nếu p95 xấu hoặc nhiệt nóng hơn rõ, bỏ layer nặng/giảm LOD hoặc rollback về lớp cũ.
