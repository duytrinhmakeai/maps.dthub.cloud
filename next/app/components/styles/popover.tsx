import * as E from 'app/components/elements';
import { styledCheckbox } from 'app/components/elements';
import LAYERS from 'app/lib/default_styles';
import { activeStyleIdAtom, styleOptionsAtom } from 'state/jotai';
import { useAtom } from 'jotai';

const MAPBOX_STYLES: readonly string[] = [
  'STANDARD_LIGHT',
  'STANDARD_DARK',
  'STANDARD',
  'STANDARD_SATELLITE',
  'OUTDOORS'
];
const DEFAULT_SATELLITE_FOR_3D = 'GOOGLE_SATELLITE';
const DEFAULT_MAPBOX_STYLE = 'STANDARD';

export function StylesPopover() {
  const [activeStyleId, setActiveStyleId] = useAtom(activeStyleIdAtom);
  const [styleOptions, setStyleOptions] = useAtom(styleOptionsAtom);

  const handleGlobeModeOn = () => {
    if (MAPBOX_STYLES.includes(activeStyleId)) {
      setStyleOptions({
        ...styleOptions,
        globeMode: true,
        styleBeforeGlobeMode: activeStyleId
      });
      setActiveStyleId(DEFAULT_SATELLITE_FOR_3D);
    } else {
      setStyleOptions({ ...styleOptions, globeMode: true });
    }
  };

  const handleGlobeModeOff = () => {
    const restoreStyle = styleOptions.styleBeforeGlobeMode ?? DEFAULT_MAPBOX_STYLE;
    setStyleOptions({
      ...styleOptions,
      globeMode: false,
      styleBeforeGlobeMode: undefined
    });
    setActiveStyleId(restoreStyle);
  };

  return (
    <div>
      <div className="flex justify-between pb-2">
        <div className="font-bold">Bản đồ nền</div>
      </div>
      <div className="pt-3 border-t border-gray-100 dark:border-gray-700">
        <div className="flex flex-row gap-4 p-2 overflow-x-auto">
          {Object.entries(LAYERS).map(([id, layer]) => {
            const isActive = id === activeStyleId;
            const iconSrc = `/layer-icons/${id}.png`;
            return (
              <div key={id} className="flex flex-col items-center">
                <button
                  className={`relative w-16 h-16 rounded border flex items-center justify-center overflow-hidden transition-colors ${
                    isActive
                      ? 'border-blue-500 ring-4 ring-blue-400 bg-blue-100 ring-offset-2'
                      : 'border-gray-400 bg-gray-200'
                  }`}
                  aria-label={`Select ${layer.name}`}
                  onClick={() => setActiveStyleId(id)}
                  type="button"
                >
                  <img
                    src={iconSrc}
                    alt={layer.name}
                    className="w-full h-full object-cover rounded"
                    style={{ aspectRatio: '1 / 1', objectFit: 'cover' }}
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = 'none';
                      el.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <span
                    className="hidden absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-600 bg-gray-100"
                    aria-hidden
                  >
                    {layer.name.slice(0, 2)}
                  </span>
                </button>
                <div className="text-xs mt-1 text-center">{layer.name}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Style options panel */}

      <div className="px-2 py-3">
        {/* Disable label visibility for raster-only styles (OSM, Google, ArcGIS) */}
        {!['OSM', 'GOOGLE', 'GOOGLE_SATELLITE', 'ARCGIS', 'ARCGIS_SATELLITE', 'MAP4D'].includes(
          activeStyleId
        ) ? (
          <label className="flex items-center gap-x-2">
            <input
              type="checkbox"
              checked={styleOptions.labelVisibility}
              onChange={(e) =>
                setStyleOptions({
                  ...styleOptions,
                  labelVisibility: e.target.checked
                })
              }
              className={styledCheckbox({ variant: 'default' })}
            />
            <E.StyledLabelSpan size="xs">Hiện nhãn bản đồ</E.StyledLabelSpan>
          </label>
        ) : (
          <span className="flex items-center gap-x-2 opacity-50 cursor-not-allowed">
            <input
              type="checkbox"
              checked={false}
              disabled
              className={styledCheckbox({ variant: 'default' })}
            />
            <E.StyledLabelSpan size="xs" style={{ color: '#888' }}>
              Hiện nhãn bản đồ (không áp dụng cho bản đồ raster)
            </E.StyledLabelSpan>
          </span>
        )}

        {/* Bản đồ địa hình (Cesium 3D) + 3D Buildings */}
        <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 space-y-3">
          {/* Bản đồ địa hình - chế độ 3D Cesium */}
          <div>
            <E.StyledLabelSpan size="xs" className="block mb-2">
              Bản đồ địa hình
            </E.StyledLabelSpan>
            <div className="flex gap-1">
              <button
                type="button"
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  styleOptions.globeMode === true
                    ? 'bg-[#34495e] text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                }`}
                onClick={handleGlobeModeOn}
              >
                Bật
              </button>
              <button
                type="button"
                className={`px-2 py-1 text-xs rounded transition-colors ${
                  styleOptions.globeMode !== true
                    ? 'bg-[#34495e] text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                }`}
                onClick={handleGlobeModeOff}
              >
                Tắt
              </button>
            </div>
            {/* Sáng/Tối khi Cesium đang bật */}
            {styleOptions.globeMode && (
              <div className="mt-2">
                <E.StyledLabelSpan size="xs" className="block mb-1">
                  Sáng / Tối
                </E.StyledLabelSpan>
                <div className="flex gap-1">
                  <button
                    type="button"
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      (styleOptions.cesiumLightMode ?? 'day') === 'day'
                        ? 'bg-amber-500 text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                    }`}
                    onClick={() =>
                      setStyleOptions({
                        ...styleOptions,
                        cesiumLightMode: 'day'
                      })
                    }
                  >
                    Sáng
                  </button>
                  <button
                    type="button"
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      styleOptions.cesiumLightMode === 'night'
                        ? 'bg-slate-700 text-white'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                    }`}
                    onClick={() =>
                      setStyleOptions({
                        ...styleOptions,
                        cesiumLightMode: 'night'
                      })
                    }
                  >
                    Tối
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3D Buildings - only for Mapbox Standard styles */}
          {['STANDARD_LIGHT', 'STANDARD_DARK', 'STANDARD', 'STANDARD_SATELLITE'].includes(
            activeStyleId
          ) &&
            !styleOptions.globeMode && (
            <div>
              <E.StyledLabelSpan size="xs" className="block mb-2">
                3D Buildings
              </E.StyledLabelSpan>
              <div className="flex gap-1">
                <button
                  type="button"
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    styleOptions.show3dObjects !== false
                      ? 'bg-[#34495e] text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                  }`}
                  onClick={() =>
                    setStyleOptions({
                      ...styleOptions,
                      show3dObjects: true
                    })
                  }
                >
                  Hiện
                </button>
                <button
                  type="button"
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    styleOptions.show3dObjects === false
                      ? 'bg-[#34495e] text-white'
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-400'
                  }`}
                  onClick={() =>
                    setStyleOptions({
                      ...styleOptions,
                      show3dObjects: false
                    })
                  }
                >
                  Ẩn
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
