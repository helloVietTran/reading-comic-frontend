# 📚 VieTruyen – WEB ĐỌC TRUYỆN TRANH ONLINE
  VieTruyen là một website đọc truyện tranh online tập trung giải quyết các bài toán thực tế ở backend như: phân quyền, caching, cron job, mua bán vật phẩm, lưu lịch sử đọc, quản lý nội dung và tối ưu hiệu năng.


Mục tiêu dự án:

1. Là cơ sở để xây dựng đồ án tốt nghiệp 

2. Áp dụng các nghiệp vụ gần với hệ thống thực tế

## 🔥 II. Mô tả một số bài toán nổi bật đã xử lý

### 1. Xác thực và phân quyền người dùng (RBAC + Token Whitelist)

Hệ thống áp dụng mô hình **RBAC (Role-Based Access Control)** với 3 actor chính:

- **Admin**: quản lý hệ thống, duyệt nội dung
- **Author**: đăng và quản lý truyện/chapter của mình
- **User**: đọc và tương tác nội dung

Quy trình xác thực sử dụng **JWT**, kết hợp với cơ chế **Token Whitelist** để tăng cường bảo mật.  
Mỗi token hợp lệ phải tồn tại trong whitelist, cho phép hệ thống:

- Chủ động **thu hồi token** khi người dùng đăng xuất
- Kiểm soát phiên đăng nhập trên nhiều thiết bị
- Giảm rủi ro khi token bị lộ

Phân quyền được kiểm soát ở cả **route-level** và **business-level**, đảm bảo mỗi actor chỉ có thể truy cập đúng phạm vi chức năng được cấp.

---

###  2. Quy trình đăng truyện có lịch phát hành và kiểm duyệt

Hệ thống hỗ trợ **Author đăng truyện/chapter kèm lịch phát hành (schedule publish)** theo quy trình sau:

1. Author tạo truyện/chapter và thiết lập thời điểm phát hành mong muốn
2. Nội dung được chuyển sang trạng thái **chờ duyệt**
3. **Admin thực hiện kiểm duyệt nội dung** trước khi cho phép phát hành

Để đảm bảo luồng phát hành không bị gián đoạn:
- Nếu **quá thời điểm phát hành đã định mà Admin chưa duyệt**, hệ thống sẽ **tự động gửi thông báo nhắc nhở đến Admin**
- Sau khi Admin duyệt thành công, **thời gian phát hành được tự động cộng thêm 1 ngày**, đảm bảo nội dung vẫn được hiển thị hợp lệ và không bị “miss lịch”

Giải pháp này giúp:
- Tách biệt rõ trách nhiệm Author – Admin
- Tránh tình trạng nội dung bị treo do chậm duyệt
- Giữ trải nghiệm nhất quán cho người đọc

---

## 3. Nested Comment – Thiết kế tối ưu cho đọc dữ liệu (Read-heavy)

### 3.1 Bài toán đặt ra

- Hệ thống hỗ trợ **comment dạng cây**, reply **không giới hạn cấp**
- Comment được load **mỗi lần người dùng mở chapter**
- Tần suất **đọc comment cao hơn rất nhiều so với ghi**

➡️ Mục tiêu: **đọc nhanh – truy vấn ít – dữ liệu nhất quán**

---

### 3.2 Mô hình dữ liệu sử dụng

Hệ thống sử dụng **Nested Set Model**, phù hợp với bài toán **đọc nhiều – ghi ít**.

```text
comment
- comment_id
- parent_comment_id
- story_id
- chapter_id
- content
- comment_left
- comment_right
- user_id
- created_at
```
---

**Note:** Các solution đã được áp dụng vào repo đồ án tốt nghiệp (branch develop) based trên repo này: https://github.com/helloVietTran/graduate-project

## III. Tính năng chính
- Sử dụng kĩ thuật lazy loading cho ảnh
- Dark & Light Theme, animation chuyển trang
- Tìm kiếm truyện theo nhiều tiêu chí (số chapter, thời gian đăng, truyện hot hay không)
- Lưu lịch sử đọc truyện theo 2 cách: lưu lịch sử theo thiết bị (local storage) và lưu lịch sử theo tài khoản
- Chức năng kiếm coin bằng cách đăng nhập hàng ngày
- Xây dựng chức năng mua vật phẩm cửa hàng (mua khung avatar, hiệu ứng text) 
- Cung cấp API quản lý truyện, quản lý chapter, quản lý người dùng, ... và quản lý tệp ảnh trên cloud
- Xây dựng tính năng tính toán level bằng cách đọc truyện, có hiệu ứng tên khác biệt giữa các level
- Phân quyền theo vai trò, có 3 vai trò user, author và admin.
- Tính năng bảng xếp hạng người dùng thúc đẩy người dùng ở lại trang web ( xếp người dùng theo số điểm và theo level) được tối ưu bằng redis, revalidate theo từng ngày.
- Chức năng bình luận theo nested set model tối ưu cho việc đọc

## IV. Công việc ở frontend
- Config biến taiwind css để tái sử dụng biến CSS
- Chia layout danh sách truyện rõ ràng, áp dụng tốt các class taiwind để xây dựng UI responsive
- Sử dụng framer motion để xây dựng hiệu ứng chuyển trang
- Xây dựng các fallback, loading, skeleton component khi đang chờ server gọi API
- Xây dựng các component có tính tái sử dụng như input, button và xây dựng chúng theo theme dark, light riêng
- Quản lý state toàn cục bằng Redux Toolkit
- Config axios gửi JWT kèm mỗi request lên server, khi JWT hết hạn, tự động gọi đến endpoint refresh JWT mới
- Sử dụng zod và react-hook-form để validate dữ liệu trước khi gửi
- Tối ưu việc call API bằng cách sử dụng kĩ thuật debounce
- Xử lý một số logic như: người dùng cập nhật URL (thay đổi query parameter) khiến state của component thay đổi tương ứng

## 🛠️ Công nghệ nổi bật
     React.js, Tailwind CSS v4, Redux Toolkit, React Query, zod, react-hook-form

## 🎬 Demo 

<table>
  <tr>
    <td><img src="./public/demo/pic_15.png" width="500"/></td>
    <td><img src="./public/demo/pic_14.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_13.png" width="500"/></td>
    <td><img src="./public/demo/pic_12.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_11.png" width="500"/></td>
    <td><img src="./public/demo/pic_10.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_9.png" width="500"/></td>
    <td><img src="./public/demo/pic_8.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_7.png" width="500"/></td>
    <td><img src="./public/demo/pic_6.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_5.png" width="500"/></td>
    <td><img src="./public/demo/pic_4.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_3.png" width="500"/></td>
    <td><img src="./public/demo/pic_2.png" width="500"/></td>
  </tr>
  <tr>
    <td><img src="./public/demo/pic_1.png" width="500"/></td>
  </tr>
</table>

### 📌Hướng Dẫn Cài Đặt và Chạy Dự Án

Để clone dự án từ GitHub về máy tính của bạn, làm theo các bước sau:

1. Mở terminal trong Visual Studio Code
   ```bash
   git clone https://github.com/helloVietTran/reading-story-web-fe
2. Di chuyển tới thư mục dự án
   ```bash
   cd reading-story-web-fe

3. chạy lệnh sau trong terminal visual studio code ở thư mục dự án 
     ```bash
     npm install
6. Để chạy dự án, chạy tiếp lệnh sau
     ```bash
     npm run dev
     ```

