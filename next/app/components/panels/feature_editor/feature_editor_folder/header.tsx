import { CaretDownIcon, Crosshair1Icon } from '@radix-ui/react-icons';
import {
  Button,
  StyledLabelSpan,
  StyledPopoverArrow,
  StyledPopoverContent,
  styledSelect,
  TContent,
  TextWell
} from 'app/components/elements';
import { t } from 'app/lib/locale';
import { extractPropertyKeys } from 'app/lib/multi_properties';
import { usePersistence } from 'app/lib/persistence/context';
import { useZoomTo } from 'app/hooks/use_zoom_to';
import { Popover as P, Tooltip } from 'radix-ui';
import type { FeatureMap } from 'types';

function PreviewProperty({ featureMap }: { featureMap: FeatureMap }) {
  const rep = usePersistence();
  const [meta, setMeta] = rep.useMetadata();
  const propertyKeys = extractPropertyKeys(featureMap);
  return (
    <div className="space-y-2">
      <StyledLabelSpan>Thuộc tính nhãn</StyledLabelSpan>
      <select
        className={`${styledSelect({ size: 'sm' })} w-full`}
        onChange={(e) => {
          void setMeta({ label: e.target.value });
        }}
        value={meta.label || ''}
      >
        <option value={''}></option>
        {propertyKeys.map((key, i) => {
          return (
            <option value={key} key={i}>
              {key}
            </option>
          );
        })}
      </select>
      <TextWell>
        Chọn thuộc tính từ dữ liệu để hiển thị làm nhãn cho mỗi đối tượng trên bản đồ và trong danh sách này.
      </TextWell>
    </div>
  );
}

export function FeatureEditorFolderHeader({
  featureMap
}: {
  featureMap: FeatureMap;
}) {
  const rep = usePersistence();
  const [meta] = rep.useMetadata();
  const zoomTo = useZoomTo();

  const handleZoomToAll = () => {
    const allFeatures = Array.from(featureMap.values());
    if (allFeatures.length > 0) {
      zoomTo(allFeatures, { animate: true, padding: 100 });
    }
  };

  return (
    <div className="flex justify-between gap-2 px-2 py-1 border-b border-gray-200 dark:border-gray-900">
      <P.Root>
        <P.Trigger aria-label={t('Add folder')} asChild>
          <Button size="xs">
            <span className="w-30 truncate">Nhãn: {meta.label}</span>{' '}
            <CaretDownIcon />
          </Button>
        </P.Trigger>
        <StyledPopoverContent align="end">
          <StyledPopoverArrow />
          <PreviewProperty featureMap={featureMap} />
        </StyledPopoverContent>
      </P.Root>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Button
            onClick={handleZoomToAll}
            size="xs"
            disabled={featureMap.size === 0}
          >
            <Crosshair1Icon />
          </Button>
        </Tooltip.Trigger>
        <TContent side="bottom">Phóng to tất cả</TContent>
      </Tooltip.Root>
    </div>
  );
}
