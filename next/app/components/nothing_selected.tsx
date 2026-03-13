import {
  DotFilledIcon,
  DownloadIcon,
  PlusIcon,
  SquareIcon
} from '@radix-ui/react-icons';
import Line from 'app/components/icons/line';
import { useOpenFiles } from 'app/hooks/use_open_files';
import { captureException } from 'integrations/errors';
import { useSetAtom } from 'jotai';
import { memo } from 'react';
import { dialogAtom } from 'state/dialog_state';
import { DialogHelpers } from 'state/dialog_helpers';
import { Button } from './elements';
import SvgPolygon from './icons/polygon';

export const NothingSelected = memo(function NothingSelected() {
  const openFiles = useOpenFiles();
  const setDialogState = useSetAtom(dialogAtom);
  return (
    <div className="px-3 pt-3 overflow-y-auto pb-4 text-gray-900 dark:text-gray-300 flex-auto geojsonio-scrollbar">
      <div className="text-sm font-semibold pb-2">
        Chọn công cụ vẽ từ menu
      </div>
      <div
        className="grid gap-x-2 gap-y-4 items-start p-2 text-sm"
        style={{
          gridTemplateColumns: 'min-content 1fr'
        }}
      >
        <div className="pt-1">
          <DotFilledIcon />
        </div>
        <div>Vẽ điểm bằng cách nhấp chuột</div>
        <div className="pt-1">
          <Line />
        </div>
        <div>
          Nhấp để vẽ các đỉnh dọc theo đường. Kết thúc đường bằng cách
          nhấp đúp hoặc nhấn Enter hoặc Escape.
        </div>
        <div className="pt-1">
          <SvgPolygon />
        </div>
        <div>
          Nhấp để vẽ các đỉnh cho đa giác. Kết thúc đa giác bằng cách nhấp
          vào điểm đầu tiên hoặc nhấn Enter hoặc Escape.
        </div>
        <div className="pt-1">
          <SquareIcon />
        </div>
        <div>
          Vẽ hình chữ nhật bằng cách nhấp và kéo để xác định kích thước.
        </div>
      </div>
      <div className="pt-4 space-y-3">
        <div className="text-sm font-semibold">Làm việc với tệp</div>
        <div className="flex items-center gap-x-2">
          <Button
            type="button"
            onClick={() => {
              openFiles().catch((e) => captureException(e));
            }}
          >
            <PlusIcon />
            Nhập
          </Button>
          <Button
            type="button"
            onClick={() => {
              setDialogState(DialogHelpers.export());
            }}
          >
            <DownloadIcon />
            Xuất
          </Button>
        </div>
      </div>
    </div>
  );
});
