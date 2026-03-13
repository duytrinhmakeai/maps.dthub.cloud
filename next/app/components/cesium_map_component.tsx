import {
  createCesiumViewer,
  styleIdToCesiumImagery,
  type CesiumViewerHandle
} from 'app/lib/cesium_map';
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from 'app/lib/constants';
import type PMap from 'app/lib/pmap';
import { dataAtom } from 'state/jotai';
import { useAtomValue } from 'jotai';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { FeatureCollection } from 'geojson';

const CESIUM_CONTAINER_ID = 'cesium-globe-map';

export function CesiumMapComponent({
  map,
  imageryStyleId,
  visible,
  lightMode = 'day',
  onCameraSync
}: {
  map: PMap | null;
  imageryStyleId: string;
  visible: boolean;
  /** Sáng (day) hoặc Tối (night) cho Cesium */
  lightMode?: 'day' | 'night';
  /** Call when switching back to 2D - sync Cesium camera to Mapbox */
  onCameraSync?: (center: [number, number], zoom: number) => void;
}) {
  const data = useAtomValue(dataAtom);
  const viewerRef = useRef<CesiumViewerHandle | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getGeoJSON = useCallback((): FeatureCollection => {
    const features = Array.from(data.featureMap.values()).map((f) => f.feature);
    return {
      type: 'FeatureCollection',
      features: features.filter((f) => f.geometry != null)
    };
  }, [data.featureMap]);

  useEffect(() => {
    if (!visible || !map?.map) return;

    let cancelled = false;
    const initCesium = async () => {
      setLoading(true);
      setError(null);
      try {
        // Đợi layout hoàn tất trước khi tạo viewer (container cần có kích thước)
        await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (cancelled) return;

        const center = map.map.getCenter();
        const zoom = map.map.getZoom();
        const imageryId = styleIdToCesiumImagery(imageryStyleId);

        const handle = await createCesiumViewer({
          containerId: CESIUM_CONTAINER_ID,
          imageryLayerId: imageryId,
          center: [center.lng, center.lat],
          zoom,
          geojson: getGeoJSON()
        });

        if (handle && !cancelled) {
          viewerRef.current = handle;
          handle.setLightMode(lightMode);
          // Resize sau khi layout - đảm bảo Cesium hiển thị đúng kích thước
          handle.resize();
          requestAnimationFrame(() => handle.resize());
          setTimeout(() => handle.resize(), 100);
        } else if (!cancelled) {
          setError('Không thể khởi tạo Cesium');
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Lỗi tải Cesium');
        }
      } finally {
        setLoading(false);
      }
    };

    initCesium();
    return () => {
      cancelled = true;
      if (viewerRef.current) {
        if (onCameraSync && map?.map) {
          const { center, zoom } = viewerRef.current.getCameraForMapbox();
          onCameraSync(center, zoom);
        }
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [visible, map?.map, imageryStyleId, onCameraSync]);

  // Sync imagery when basemap changes while Cesium is visible
  useEffect(() => {
    if (visible && viewerRef.current) {
      viewerRef.current.setImagery(styleIdToCesiumImagery(imageryStyleId));
    }
  }, [visible, imageryStyleId]);

  // Sync light mode (Sáng/Tối) when changed
  useEffect(() => {
    if (visible && viewerRef.current) {
      viewerRef.current.setLightMode(lightMode);
    }
  }, [visible, lightMode]);

  // Resize Cesium when container size changes
  useEffect(() => {
    if (!visible || !viewerRef.current) return;
    const el = document.getElementById(CESIUM_CONTAINER_ID);
    if (!el) return;
    const ro = new ResizeObserver(() => {
      viewerRef.current?.resize();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [visible]);

  // Đồng bộ camera Cesium khi dùng Mapbox controls (zoom, la bàn) trong chế độ 3D
  useEffect(() => {
    if (!visible || !map?.map || !viewerRef.current) return;
    const onMoveEnd = () => {
      const center = map.map.getCenter();
      const zoom = map.map.getZoom();
      viewerRef.current?.syncFromMapbox([center.lng, center.lat], zoom);
    };
    map.map.on('moveend', onMoveEnd);
    return () => map.map.off('moveend', onMoveEnd);
  }, [visible, map?.map]);

  return (
    <div
      id={CESIUM_CONTAINER_ID}
      className="absolute inset-0 w-full h-full z-10"
      style={{
        display: visible ? 'block' : 'none',
        visibility: visible ? 'visible' : 'hidden',
        pointerEvents: visible ? 'auto' : 'none'
      }}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 z-10">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Đang tải Cesium 3D...
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-50 dark:bg-red-900/20 z-10">
          <div className="text-sm text-red-600 dark:text-red-400">{error}</div>
        </div>
      )}
    </div>
  );
}
