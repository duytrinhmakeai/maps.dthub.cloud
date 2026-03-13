import { Cross1Icon, InfoCircledIcon } from '@radix-ui/react-icons';
import { contentLike } from 'app/components/elements';
import { useBreakpoint } from 'app/hooks/use_responsive';
import { getIsMac, localizeKeybinding } from 'app/lib/utils';
import clsx from 'clsx';
import { useAtom, useAtomValue } from 'jotai';
import { hideHintsAtom, selectionAtom } from 'state/jotai';
import { Mode, modeAtom } from 'state/mode';

function ModeHint({
  mode,
  children
}: {
  mode: Mode;
  children: React.ReactNode;
}) {
  const [hideHints, setHideHints] = useAtom(hideHintsAtom);

  if (hideHints.includes(mode)) {
    return null;
  }

  return (
    <div
      className={clsx(
        'z-0 absolute top-2 left-2 px-2 text-sm flex gap-x-2 items-center dark:text-white',
        contentLike
      )}
    >
      <InfoCircledIcon />
      {children}

      <button
        type="button"
        onClick={() => {
          setHideHints((hints) => {
            return hints.concat(mode);
          });
        }}
        className="pl-3"
      >
        <Cross1Icon className="w-2 h-2" />
      </button>
    </div>
  );
}

export function ModeHints() {
  const mode = useAtomValue(modeAtom);
  const selection = useAtomValue(selectionAtom);
  const show = useBreakpoint('lg');
  const isMac = getIsMac();

  if (!show) {
    return null;
  }

  const hold = (shift: boolean = false) => (
    <div className="text-xs">
      Giữ {localizeKeybinding('Option', isMac)} để bắt dính vào đối tượng có sẵn.
      {shift ? ' Giữ Shift để bắt dính góc vuông.' : null}
    </div>
  );

  switch (mode.mode) {
    case Mode.DRAW_RECTANGLE: {
      return (
        <ModeHint mode={mode.mode}>
          {selection.type === 'single'
            ? 'Thả chuột để hoàn thành'
            : 'Nhấp và kéo để vẽ hình chữ nhật'}
        </ModeHint>
      );
    }
    case Mode.LASSO:
    case Mode.DRAW_POINT: {
      // This one is pretty self-explanatory I think.
      return null;
    }
    case Mode.DRAW_POLYGON: {
      return (
        <ModeHint mode={mode.mode}>
          {selection.type === 'single' ? (
            <div>
              Kết thúc bằng cách nhấp điểm đầu, nhấp đúp hoặc nhấn Enter
              <br />
              {hold(true)}
            </div>
          ) : (
            'Nhấp để bắt đầu đa giác, sau đó nhấp để thêm từng đỉnh'
          )}
        </ModeHint>
      );
    }
    case Mode.NONE: {
      if (selection.type === 'single') {
        if (mode.modeOptions?.hasResizedRectangle) {
          return (
            <ModeHint mode={mode.mode}>
              Đang đổi kích thước hình chữ nhật. Giữ Cmd để chỉnh sửa như đa giác.
            </ModeHint>
          );
        } else {
          return (
            <ModeHint mode={mode.mode}>
              <div>
                Giữ phím cách & kéo để di chuyển toàn bộ đối tượng. Giữ Option &
                kéo để xoay.
                <br />
                {hold()}
              </div>
            </ModeHint>
          );
        }
      }
      break;
    }
    case Mode.DRAW_CIRCLE: {
      return (
        <ModeHint mode={mode.mode}>
          {selection.type === 'single'
            ? 'Thả chuột để hoàn thành'
            : 'Nhấp và kéo để vẽ hình tròn'}
        </ModeHint>
      );
    }
    case Mode.DRAW_LINE: {
      return (
        <ModeHint mode={mode.mode}>
          {selection.type === 'single' ? (
            <div>
              Kết thúc đường bằng nhấp đúp hoặc nhấn Enter
              <br />
              {hold(true)}
            </div>
          ) : (
            'Nhấp để bắt đầu đường, sau đó nhấp để thêm từng đỉnh'
          )}
        </ModeHint>
      );
    }
  }

  return null;
}
