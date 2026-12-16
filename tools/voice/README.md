# Giọng sư tử thu sẵn

Nhà của Sư tử và 21 game phát giọng sư tử từ các file mp3 trong thư mục `voice/`.
Câu nào chưa có file thì đọc bằng giọng có sẵn trong máy, như trước.

## Thu âm (chạy một lần, miễn phí)

Cần Python 3.9 trở lên và mạng tới github.com.

```
git clone https://github.com/studio-indie-game/kho-game-starters.git
cd kho-game-starters
pip install kokoro-onnx lameenc
python tools/voice/make_voice.py
git add voice
git commit -m "Thu giọng sư tử"
git push
```

Lần đầu, công cụ tải mô hình giọng đọc Kokoro 82M (giấy phép Apache 2.0, khoảng 340 MB)
vào `tools/voice/model/` (không đưa lên GitHub). Thu khoảng 1600 câu mất chừng 10 đến 20 phút trên máy tính thường.

## Thêm câu hoặc đổi giọng

- Thêm câu: sửa `tools/voice/lines.json`, chạy lại. Câu đã thu được giữ nguyên.
- Đổi giọng: đặt biến `LION_VOICE` (ví dụ `af_bella`) và `LION_CUB` (1.0 là giọng gốc, 1.09 là giọng bạn nhỏ),
  xoá thư mục `voice/`, rồi chạy lại.
