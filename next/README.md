# DTHUB GEOJSON

Công cụ chỉnh sửa dữ liệu không gian nhanh, đơn giản trên trình duyệt. DTHUB GEOJSON cho phép tạo và chỉnh sửa dữ liệu không gian (hình học và thuộc tính) trực tiếp trong trình duyệt.

## Tính năng

- **Tạo và chỉnh sửa dữ liệu không gian** (hình học và thuộc tính) trên trình duyệt
- **Nhập và xuất** nhiều định dạng: GeoJSON, KML, CSV, Shapefile
- **Vẽ** điểm, đường, đa giác, hình chữ nhật, hình tròn trên bản đồ tương tác
- **Chỉnh sửa thuộc tính hàng loạt** qua Feature Editor hoặc bảng
- **Bản đồ địa hình 3D** với Cesium (đồi núi, chế độ sáng/tối)
- **Việt hóa toàn diện** giao diện
- **Phím tắt** cho chỉnh sửa và điều hướng hiệu quả
- **Tham số URL** để tải dữ liệu từ nguồn ngoài

## Yêu cầu

- [Node.js](https://nodejs.org/) >= 20.19.4
- npm >= 10.13.1

## Cài đặt

```bash
git clone https://github.com/duytrinhmakeai/geojson.dthub.cloud.git
cd geojson.dthub.cloud/next
npm install
```

## Cấu hình

Tạo file `.env` trong thư mục `next`:

```env
# Mapbox token (bắt buộc) - lấy miễn phí tại https://account.mapbox.com/access-tokens/
VITE_PUBLIC_MAPBOX_TOKEN=pk.eyJ1...

# Cesium Ion token (tùy chọn, cho địa hình 3D) - lấy tại https://ion.cesium.com/tokens
VITE_PUBLIC_CESIUM_ION_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Chạy

```bash
# Chế độ phát triển
npm run dev

# Build production
npm run build
```

Ứng dụng chạy tại `http://localhost:5173` (hoặc port khác nếu 5173 đã được dùng).

## Công nghệ

- **React 18** + **TypeScript**
- **Vite 7** - build tool
- **Mapbox GL JS** - bản đồ 2D
- **Cesium** - bản đồ 3D địa hình
- **Jotai** - quản lý state
- **Tailwind CSS** - styling

## Nguồn gốc

Dự án dựa trên [geojson.io](https://geojson.io) và [Placemark Play](https://play.placemark.io/), được phát triển bởi [Tom MacWright](https://macwright.com) và cộng đồng mapping.

## Giấy phép

Mã nguồn mở. Xem file LICENSE trong repository.
