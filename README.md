# Read and Stick Game


"Read and Stick Game" là một trò chơi giáo dục tương tác được xây dựng với React và Phaser, giúp người chơi rèn luyện kỹ năng đọc hiểu và nhận biết từ vựng.

## Triển khai nhanh

Để khởi chạy dự án trên máy cục bộ, làm theo các bước sau:

1.  **Clone repository:**
    ```bash
    git clone <YOUR_REPO_URL>
    cd read-and-stick-game
    ```
2.  **Cài đặt dependencies:**
    ```bash
    npm install # hoặc yarn install
    ```
3.  **Khởi động ứng dụng:**
    ```bash
    npm start # hoặc yarn start
    ```
    Ứng dụng sẽ mở trên trình duyệt tại [http://localhost:3000](http://localhost:3000).

## Tính năng chính

* **Màn hình khởi động (React)**: Giao diện trực quan với nút "Play" và nhạc nền riêng biệt.
* **Trò chơi giáo dục (Phaser)**:
    * Hiển thị hình ảnh và câu hỏi trắc nghiệm từ vựng.
    * Phản hồi trực quan và âm thanh cho đáp án đúng/sai.
    * Hệ thống tính điểm và hiển thị kết quả.
    * Điều khiển âm lượng trong game.
* **Điều hướng liền mạch**:
    * Nút "Home" trong game đưa người chơi về màn hình khởi động.
    * Nút "Replay" khởi động lại game từ đầu.
* **Kiến trúc Hybrid**: Kết hợp giao diện người dùng React với engine game Phaser mạnh mẽ.

## Cấu trúc dự án

Dự án có cấu trúc chính bao gồm:

* **`src/assets/`**: Chứa tất cả hình ảnh và âm thanh của trò chơi.
* **`src/components/`**: Các React Components quản lý giao diện (`StartScreen.js`, `GameScreen.js`). `GameScreen.js` là nơi nhúng Phaser game.
* **`src/phaser/`**: Chứa logic chính của game Phaser (`GameScene.js`).
* **`src/App.js`**: Component React gốc, quản lý luồng chuyển đổi giữa `StartScreen` và `GameScreen`.

## Cách chơi

1.  **Màn hình khởi động**: Nhấn "Play" để vào game. Nhạc nền của màn hình khởi động sẽ dừng.
2.  **Trong game**:
    * Chọn đáp án đúng cho hình ảnh hiển thị.
    * Quan sát điểm số và phản hồi của game.
    * Sử dụng nút loa để điều chỉnh âm lượng.
3.  **Màn hình kết quả**: Xem điểm số và các tùy chọn:
    * **Home**: Trở về màn hình khởi động.
    * **Replay**: Chơi lại game.
    * **Next**: (Chức năng đang phát triển).

## Công nghệ sử dụng

* **React.js**
* **Phaser 3**
* **JavaScript (ES6+)**
* **CSS**

