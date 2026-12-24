# GitHub: lưu trữ và tự động kiểm duyệt

Starter có thể đặt ở một repo mới **private**. Không có lệnh deploy production hay credentials. Không copy vào game main để tránh tác động nhầm.

Tại thư mục starter đã giải nén, chạy:

    npm ci --ignore-scripts
    npm test
    npm run validate

Nếu tự tạo repo từ máy đã đăng nhập, sau khi kiểm tra tên và owner:

    git init -b main
    git add .
    git commit -m "Initialize Eteru game VFX workflow starter"
    gh repo create thantaigocua1515-cmd/vfx-workflow-starter --private --source=. --remote=origin --push

Lệnh trên chỉ dùng nếu repo mới chưa được tạo. Nếu repo đã tồn tại, kiểm tra đúng repo đã được cấp phép và push qua nhánh/PR của repo đó; không force push, không ghi đè repo game. Không tạo public theo mặc định.

CI (.github/workflows/ci.yml) chạy trên push/PR: Node 24, npm ci, test lifecycle fixture và validate registry. Quyền CI chỉ đọc source. Workflow dispatch nhận effect_id tùy chọn để chạy hồ sơ release gate riêng. Kết quả đó không phải GPU benchmark và không tự triển khai game. Marker verified chỉ được lưu sau QA thật.

Khi dự án thêm export thật, commit files + checksum + report. Với source mã và tài liệu, dùng nhánh và review thông thường. Không thêm token, mật khẩu, dữ liệu game hoặc thông tin người chơi vào repo. Không tải lên toàn bộ editor hoặc tài nguyên chưa rõ giấy phép.

Sau khi gate và review, dùng PR riêng tích hợp vào game trên staging. Chỉ deploy production khi đã có phê duyệt deployment, build và rollback plan đúng game.
