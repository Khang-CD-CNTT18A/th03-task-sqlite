# TH03 – Ứng dụng quản lý công việc bằng SQLite

## 1. Thông tin sinh viên

- **Họ và tên:** Lâm Minh Khang
- **Lớp:** CNTT18A
- **Bài thực hành:** TH03 – Task SQLite

## 2. Giới thiệu

Ứng dụng quản lý công việc được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị.

## 3. Chức năng

- Thêm công việc.
- Hiển thị danh sách công việc.
- Chỉnh sửa công việc.
- Xóa công việc với hộp thoại xác nhận.
- Tìm kiếm công việc.
- Đánh dấu hoàn thành.
- Thống kê số lượng công việc.
- Kiểm tra dữ liệu nhập trống.
- Lưu trữ dữ liệu bằng SQLite.

## 4. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- SQLite
- Visual Studio Code

## 5. Cấu trúc dự án

```text
th03-task-sqlite/
├── assets/
├── screenshots/
├── src/
│   ├── components/
│   │   └── TaskRow.js
│   └── db/
│       └── tasksDb.js
├── App.js
├── app.json
├── package.json
└── README.md
```

## 6. Hướng dẫn cài đặt

```bash
npm install
npx expo start --tunnel
```

Mở Expo Go trên điện thoại và quét mã QR.

## 7. Hình ảnh minh chứng

### Giao diện chính

![alt text](th03.1.jpg)

### Thêm công việc

![alt text](th03.2.jpg)

### Chỉnh sửa công việc

![alt text](th03.3.jpg)

### Đánh dấu hoàn thành

![alt text](th03.4.jpg)

### Tìm kiếm công việc

![alt text](th03.5.jpg)

### Hộp thoại xác nhận xóa

![alt text](th03.6.jpg)

## 8. Kết quả

Ứng dụng đã chạy thành công trên điện thoại và các chức năng quản lý công việc hoạt động ổn định.