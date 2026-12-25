# BAO NOTES – TH01

## 1. Thông tin sinh viên

- Họ và tên: Đỗ Trung Ngọc Bảo
- Lớp: CDCNTT18A
- Môn học: Lập trình ứng dụng di động
- Nhiệm vụ: TH01 – Giao diện ứng dụng ghi chú đa màn hình
- Tên ứng dụng: BAO NOTES

## 2. Giới thiệu ứng dụng

BAO NOTES là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native và Expo. Ứng dụng cho phép người dùng xem danh sách, xem chi tiết, thêm và chỉnh sửa ghi chú.

## 3. Công nghệ sử dụng

- React Native
- Expo
- Expo Go
- JavaScript
- Visual Studio Code
- Git và GitHub
- Trợ lý học lập trình PLAI

## 4. Chức năng ứng dụng

- Hiển thị danh sách ghi chú bằng FlatList.
- Hiển thị chi tiết ghi chú.
- Thêm ghi chú mới.
- Chỉnh sửa ghi chú.
- Kiểm tra tiêu đề và nội dung không được để trống.
- Hiển thị thông báo khi lưu thành công.
- Điều hướng giữa ba màn hình.
- Quản lý trạng thái bằng useState.
- Truyền dữ liệu thông qua props.
- Tái sử dụng các component giao diện.

## 5. Cấu trúc mã nguồn

```text
th01-notes/
├── App.js
├── app.json
├── package.json
├── assets/
├── src/
│   ├── components/
│   │   ├── ActionButton.js
│   │   └── NoteCard.js
│   └── screens/
│       ├── NotesListScreen.js
│       ├── NoteDetailScreen.js
│       └── NoteFormScreen.js
└── screenshots/
```

## 6. Quá trình học tập với PLAI

### PC1 – Hiểu đề bài

Phân tích yêu cầu xây dựng ứng dụng ghi chú gồm ba màn hình và các component tái sử dụng.

### PC2 – Tìm cách giải quyết

Thiết kế cấu trúc thư mục, giao diện màu tím xanh, mô hình dữ liệu ghi chú và cách quản lý trạng thái.

### PC3 – Hỗ trợ viết mã

Tham khảo hướng dẫn của trợ lý PLAI để xây dựng màn hình danh sách, chi tiết và biểu mẫu nhập ghi chú.

### PC4 – Tìm và sửa lỗi

Lỗi gặp phải:

```text
Cannot read property 'title' of undefined
```

Nguyên nhân: đặt nhầm mã nguồn NoteCard trong ActionButton.js.

Cách khắc phục: tách riêng các component, kiểm tra props và khởi động lại Expo.

Đã nhập thông tin lỗi vào PLAI nhưng không thể nhận thêm hướng dẫn do hết 5 lượt hỗ trợ AI trong ngày.

### PC5 – Tự kiểm thử

Thực hiện kiểm tra ứng dụng trực tiếp trên Expo Go, bao gồm hiển thị danh sách, xem chi tiết, thêm, chỉnh sửa và kiểm tra dữ liệu đầu vào.

Chưa nhận hướng dẫn PC5 từ PLAI do hết hạn mức AI trong ngày.

## 7. Hướng dẫn chạy ứng dụng

Cài đặt thư viện:

```bash
npm install
```

Khởi động Expo:

```bash
npx expo start
```

Nếu gặp vấn đề kết nối mạng:

```bash
npx expo start --tunnel --clear
```

Mở Expo Go trên điện thoại và quét mã QR.

## 8. Hình ảnh minh chứng

### Ảnh 01 – Danh sách ghi chú

![Danh sách ghi chú](screenshots/01-danh-sach.png)

### Ảnh 02 – Chi tiết ghi chú

![Chi tiết ghi chú](screenshots/02-chi-tiet-ghi-chu.png)

### Ảnh 03 – Thêm ghi chú

![Thêm ghi chú](screenshots/03-them-ghi-chu.png)

### Ảnh 04 – Lưu thành công

![Lưu thành công](screenshots/04-luu-thanh-cong.png)

### Ảnh 05 – Danh sách sau khi cập nhật

![Danh sách cập nhật](screenshots/05-danh-sach-cap-nhat.png)

### Ảnh 06 – Chỉnh sửa ghi chú

![Chỉnh sửa ghi chú](screenshots/06-chinh-sua.png)

### Ảnh 07 – Kiểm tra dữ liệu không hợp lệ

![Kiểm tra lỗi](screenshots/07-kiem-tra-loi.png)

## 9. Kết luận

Thông qua bài thực hành TH01, em đã vận dụng kiến thức về component, props, state, FlatList, TextInput và xử lý sự kiện trong React Native.

Ứng dụng quản lý dữ liệu bằng useState, chưa hỗ trợ lưu trữ vĩnh viễn sau khi khởi động lại.

---

**Sinh viên thực hiện: Đỗ Trung Ngọc Bảo**

**BAO NOTES – React Native & Expo – TH01**

## Liên kết sản phẩm

- Sinh viên: Đỗ Trung Ngọc Bảo
- Mã sinh viên: CDCNTT18A05
- Bài thực hành: TH01
- Tên ứng dụng: BAO NOTES

### Chạy ứng dụng trực tuyến

- [Mở ứng dụng trên Expo Snack](https://snack.expo.dev/@dotrungngocbao/bao-notes-th01)

### Mã nguồn GitHub

- [Xem mã nguồn BAO NOTES](https://github.com/DoTrungNgocBao/th01-notes)

Giảng viên có thể truy cập Expo Snack để kiểm tra
giao diện và các chức năng của ứng dụng trực tiếp.
