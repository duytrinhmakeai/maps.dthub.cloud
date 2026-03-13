**DTHUB GEOJSON** là công cụ hữu ích để tạo và chỉnh sửa dữ liệu không gian. Với DTHUB GEOJSON, bạn có thể nhanh chóng tạo tập dữ liệu mới, chỉnh sửa dữ liệu hiện có và xuất công việc để sử dụng trong các ứng dụng khác.

Hỗ trợ định dạng [GeoJSON](https://geojson.org/) cung cấp cách đơn giản, được sử dụng rộng rãi để biểu diễn các đối tượng địa lý và thuộc tính của chúng bằng JSON.

## Nhập dữ liệu

Bạn có thể bắt đầu làm việc với dữ liệu theo nhiều cách:

- **Nút Nhập:** Nhấp nút **Nhập** để chọn và tải lên tệp dữ liệu.
- **Kéo & Thả:** Kéo tệp dữ liệu trực tiếp lên bản đồ.
- **Dán GeoJSON:** Dán văn bản GeoJSON trực tiếp vào **bảng JSON**.

Khi nhập GeoJSON, bạn có thể nhập `Geometry`, `Feature` hoặc `FeatureCollection`.

Bạn không cần nhập dữ liệu để bắt đầu—chỉ cần dùng công cụ vẽ để tạo đối tượng mới từ đầu!

## Làm việc với đối tượng

Các đối tượng trong tập dữ liệu được liệt kê ở thanh bên trái. Bạn có thể:

- Kéo và thả đối tượng để sắp xếp lại.
- Nhấp đúp vào đối tượng để phóng to bản đồ đến vị trí của nó.
- Nhấp chuột phải vào đối tượng để xem thêm tùy chọn.
- Bật/tắt hiển thị đối tượng bằng biểu tượng mắt.
- Dùng menu nhãn để chọn thuộc tính dùng làm nhãn để nhận diện đối tượng.

Dùng công cụ vẽ để thêm đối tượng mới. Bạn có thể thêm điểm, đường, đa giác, hình chữ nhật và hình tròn (Hình tròn được biểu diễn dưới dạng đa giác 64 đỉnh vì GeoJSON không hỗ trợ hình tròn thật).

Khi một hoặc nhiều đối tượng được chọn, một bộ công cụ bổ sung sẽ xuất hiện, bao gồm thao tác hình học, nhân bản và nhiều hơn nữa. Bạn có thể chọn nhiều đối tượng bằng cách giữ <kbd>Shift</kbd> và nhấp vào đối tượng trong thanh bên trái hoặc trên bản đồ.

### Chỉnh sửa hình học

Chọn đối tượng để chỉnh sửa hình học của nó.

- Kéo các đỉnh để thay đổi hình dạng đường và đa giác.
- Kéo điểm giữa hai đỉnh để thêm đỉnh mới.
- <kbd>Delete</kbd> để xóa đỉnh được chọn.
- <kbd>Option</kbd> + kéo đỉnh để bắt dính vào đối tượng gần đó.
- Giữ <kbd>Space</kbd> và kéo để di chuyển đối tượng.
- <kbd>CMD</kbd> + <kbd>Option</kbd> + kéo để xoay đối tượng.

### Chỉnh sửa thuộc tính

Khi một hoặc nhiều đối tượng được chọn, bảng **Chỉnh sửa đối tượng** sẽ xuất hiện với bảng chỉnh sửa thuộc tính. Bạn có thể chọn nhiều đối tượng để cập nhật thuộc tính hàng loạt.

Bạn cũng có thể chỉnh sửa thuộc tính trong **Bảng**, nơi bạn có thể duyệt tất cả đối tượng.

## Xuất dữ liệu

Dùng **nút xuất** để lưu dữ liệu, hoặc sao chép GeoJSON từ **bảng JSON**.

Ngoài xuất GeoJSON, bạn có thể chọn các định dạng tệp khác như KML, CSV hoặc Shapefile.

Khi xuất GeoJSON, DTHUB GEOJSON luôn xuất FeatureCollection.

## Phím tắt

<table>
  <thead>
    <tr>
      <th>Phím tắt</th>
      <th>Thao tác</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><kbd>1</kbd></td><td>Chọn</td></tr>
    <tr><td><kbd>2</kbd></td><td>Vẽ điểm</td></tr>
    <tr><td><kbd>3</kbd></td><td>Vẽ đường</td></tr>
    <tr><td><kbd>4</kbd></td><td>Vẽ đa giác</td></tr>
    <tr><td><kbd>5</kbd></td><td>Vẽ hình chữ nhật</td></tr>
    <tr><td><kbd>Esc</kbd></td><td>Thoát vẽ / xóa chọn</td></tr>
    <tr><td><kbd>]</kbd></td><td>Bảng tiếp theo</td></tr>
    <tr><td><kbd>[</kbd></td><td>Bảng trước</td></tr>
    <tr><td><kbd>⌘+k</kbd></td><td>Tìm kiếm</td></tr>
    <tr><td><kbd>⌘+o</kbd></td><td>Mở</td></tr>
    <tr><td><kbd>⌘+s</kbd></td><td>Lưu</td></tr>
    <tr><td><kbd>⌘+a</kbd></td><td>Chọn tất cả</td></tr>
    <tr><td><kbd>⌘+z</kbd></td><td>Hoàn tác</td></tr>
    <tr><td><kbd>⌘+y</kbd></td><td>Làm lại</td></tr>
  </tbody>
</table>

## Điều khiển chuột

- **Nhấp** để chọn đối tượng.
- Giữ <kbd>Shift</kbd> khi vẽ đường hoặc đa giác để vẽ góc vuông.
- **Shift-nhấp** để chọn thêm đối tượng.
- **Shift-nhấp** và kéo để chọn đối tượng bằng công cụ lasso hình chữ nhật.
- **Nhấp chuột phải** vào đối tượng để biến đổi, xóa hoặc xem chi tiết.
- Giữ <kbd>Space</kbd> và kéo để di chuyển đối tượng.
- Khi đối tượng đã được chọn, **Shift-nhấp** và **Shift-nhấp-kéo** sẽ chọn các đỉnh từ đối tượng đó.

## Tham số URL

Bạn có thể tải dữ liệu vào DTHUB GEOJSON bằng tham số URL.

| Tham số | Ví dụ |
| ------- | ------ |
| `data` - Tải dữ liệu từ URL hoặc data URI (GeoJSON, KML, CSV, v.v.) | `?data=https://example.com/file.geojson` |
| `id` - Tải dữ liệu từ đường dẫn GitHub hoặc Gist | `?id=github:username/repo/branch/path/to/file.geojson` |

## SimpleStyle

**DTHUB GEOJSON** hỗ trợ [simplestyle spec](https://github.com/mapbox/simplestyle-spec) cho linestring và polygon, cho phép bạn tạo kiểu hình học hiển thị trên bản đồ bằng cách thêm thuộc tính cụ thể (ví dụ `fill` hoặc `stroke` để đặt màu tô và viền) vào đối tượng GeoJSON.

## Thông tin thêm

- [Đặc tả GeoJSON](https://geojson.org/)
- [Simplestyle spec](https://github.com/mapbox/simplestyle-spec/tree/master/1.1.0)
- [Hướng dẫn GeoJSON](https://docs.mapbox.com/help/glossary/geojson/)
