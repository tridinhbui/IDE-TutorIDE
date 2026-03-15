# Phân phối AI Coding Cockpit

## Đóng gói app để người khác cài được

### Yêu cầu
- Node.js đã cài
- Chạy `npm install` trước

### Lệnh build

```bash
# macOS (dmg + zip)
npm run dist:mac

# Windows (installer + portable)
npm run dist:win

# Linux (AppImage + deb)
npm run dist:linux

# Build theo platform hiện tại
npm run dist
```

### Output
- **macOS**: `release/AI Coding Cockpit-2.0.0-arm64.dmg` và `.zip`
- **Windows**: `release/AI Coding Cockpit Setup 2.0.0.exe` (NSIS) và portable
- **Linux**: `release/AI Coding Cockpit-2.0.0.AppImage` và `.deb`

### Phân phối
1. Upload file `.dmg` (Mac) hoặc `.exe` (Windows) lên GitHub Releases, Google Drive, v.v.
2. Người dùng tải về và mở file
3. **Mac**: Kéo app vào Applications
4. **Windows**: Chạy installer, chọn thư mục cài đặt

### Lưu ý
- **Python**: Người dùng cần cài Python trên máy để chạy code. App dùng `python3` (Mac/Linux) hoặc `python` (Windows).
