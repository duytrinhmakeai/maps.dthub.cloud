import { CircleIcon } from '@radix-ui/react-icons';
import { DialogHeader } from 'app/components/dialog';
import { styledInlineA } from 'app/components/elements';

export function CircleTypesDialog() {
  return (
    <>
      <DialogHeader title="Loại hình tròn" titleIcon={CircleIcon} />
      <div>
        <p>
          DTHUB GEOJSON hỗ trợ ba loại hình tròn: Mercator, Trắc địa và Độ. Các
          loại này khác nhau như thế nào và khi nào nên dùng từng loại?
        </p>
        <div className="font-bold pb-1 pt-4">Hình tròn Mercator</div>
        <i>Hình tròn hiển thị đúng dạng tròn trên bản đồ</i>
        <p>
          Đây là hình tròn sẽ <em>hiển thị đúng dạng tròn</em> trên bản đồ.
          Không bị méo thành hình elip hay nửa tròn. Điều này do chúng được vẽ
          theo{' '}
          <a
            href="https://en.wikipedia.org/wiki/Web_Mercator_projection"
            className={styledInlineA}
          >
            phép chiếu Web Mercator
          </a>
          . Các hình tròn này cũng hiển thị đúng dạng tròn trên Mapbox, Google
          và các bản đồ web phổ biến khác.
        </p>
        <p className="pt-2">
          Dùng loại này:{' '}
          <i>khi bạn muốn hình tròn hiển thị đúng dạng tròn trên bản đồ web.</i>
        </p>

        <div className="font-bold pb-1 pt-4">Hình tròn trắc địa</div>
        <i>Hình tròn có bán kính thực tế</i>
        <p>
          Đây là hình tròn có bán kính theo đơn vị thực tế. Bạn có thể vẽ hình
          tròn trắc địa với bán kính &quot;100 dặm&quot; hoặc &quot;1.000
          mét&quot; và nó sẽ bao phủ đúng vùng địa lý đó. Trên bản đồ Web
          Mercator và hầu hết bản đồ web khác, các hình tròn này sẽ trông như
          hình elip, tùy vị trí.
        </p>
        <p className="pt-2">
          Dùng loại này:{' '}
          <i>khi bạn muốn hình tròn có bán kính theo đơn vị thực tế.</i>
        </p>

        <div className="font-bold pb-1 pt-4">Hình tròn theo độ</div>
        <p>
          Đây là hình tròn có bán kính tính bằng đơn vị độ kinh độ và vĩ độ.
        </p>
        <p className="pt-2">
          Dùng loại này:{' '}
          <i>
            khi bạn muốn hình tròn hiển thị đúng dạng tròn trên bản đồ
            equirectangular, hoặc khi cần vẽ theo số đo độ thập phân.
          </i>
        </p>
      </div>
    </>
  );
}
