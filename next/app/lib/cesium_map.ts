/**
 * Cesium 3D Globe - nạp lười (lazy) khi người dùng bật chế độ 3D.
 * Maps our basemap IDs to Cesium imagery providers.
 * Địa hình 3D (đồi núi) dùng Cesium World Terrain - cần token tại https://ion.cesium.com/tokens
 *
 * Cesium được self-host tại /cesium/<version>/ (nginx alias -> /home/cesium/).
 * Trước đây nạp từ cdn.jsdelivr.net - phụ thuộc CDN ngoài, chế độ 3D chết nếu CDN không vào được.
 */

import { env } from 'app/lib/env_client';

const CESIUM_VERSION = '1.144';
const CESIUM_BASE = `/cesium/${CESIUM_VERSION}/`;

export type CesiumImageryId =
  | 'OSM'
  | 'GOOGLE'
  | 'GOOGLE_SATELLITE'
  | 'ARCGIS'
  | 'ARCGIS_SATELLITE'
  | 'MAP4D';

/** Map our style IDs to Cesium imagery provider IDs */
export function styleIdToCesiumImagery(styleId: string): CesiumImageryId {
  const map: Record<string, CesiumImageryId> = {
    OSM: 'OSM',
    GOOGLE: 'GOOGLE',
    GOOGLE_SATELLITE: 'GOOGLE_SATELLITE',
    ARCGIS: 'ARCGIS',
    ARCGIS_SATELLITE: 'ARCGIS_SATELLITE',
    MAP4D: 'MAP4D'
  };
  return map[styleId] || 'OSM';
}

declare global {
  interface Window {
    CESIUM_BASE_URL?: string;
    Cesium?: typeof import('cesium');
  }
}

let _loaded = false;
let _loading = false;
const _loadCallbacks: Array<(err?: Error) => void> = [];

export function loadCesium(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (_loaded) {
      resolve();
      return;
    }
    _loadCallbacks.push((err) => (err ? reject(err) : resolve()));
    if (_loading) return;
    _loading = true;

    (window as any).CESIUM_BASE_URL = CESIUM_BASE;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CESIUM_BASE + 'Widgets/widgets.css';
    document.head.appendChild(link);

    const script = document.createElement('script');
    script.src = CESIUM_BASE + 'Cesium.js';
    script.onload = () => {
      _loaded = true;
      _loading = false;
      const cbs = _loadCallbacks.splice(0);
      cbs.forEach((cb) => cb());
    };
    script.onerror = () => {
      _loading = false;
      const cbs = _loadCallbacks.splice(0);
      const err = new Error(`Failed to load Cesium from ${CESIUM_BASE}`);
      cbs.forEach((cb) => cb(err));
    };
    document.head.appendChild(script);
  });
}

function getImageryProvider(Cesium: typeof import('cesium'), layerId: CesiumImageryId) {
  const map: Record<string, () => Cesium.ImageryProvider> = {
    OSM: () =>
      new (Cesium as any).OpenStreetMapImageryProvider({
        url: 'https://tile.openstreetmap.org/'
      }),
    GOOGLE: () =>
      new (Cesium as any).UrlTemplateImageryProvider({
        url: 'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
        subdomains: ['0', '1', '2', '3'],
        maximumLevel: 20,
        credit: new (Cesium as any).Credit('Google')
      }),
    GOOGLE_SATELLITE: () =>
      new (Cesium as any).UrlTemplateImageryProvider({
        url: 'https://mt{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
        subdomains: ['0', '1', '2', '3'],
        maximumLevel: 20,
        credit: new (Cesium as any).Credit('Google')
      }),
    ARCGIS: () =>
      new (Cesium as any).UrlTemplateImageryProvider({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        maximumLevel: 19,
        credit: new (Cesium as any).Credit('Esri')
      }),
    ARCGIS_SATELLITE: () =>
      new (Cesium as any).UrlTemplateImageryProvider({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        maximumLevel: 19,
        credit: new (Cesium as any).Credit('Esri')
      }),
    MAP4D: () =>
      new (Cesium as any).UrlTemplateImageryProvider({
        url: 'https://rtile.Map4D.vn/all/2d/{z}/{x}/{y}.png',
        maximumLevel: 20,
        credit: new (Cesium as any).Credit('Map4D')
      })
  };
  const fn = map[layerId] || map.OSM;
  return fn();
}

export interface CesiumViewerOptions {
  containerId: string;
  imageryLayerId: CesiumImageryId;
  center: [number, number];
  zoom: number;
  geojson?: GeoJSON.FeatureCollection;
  /** Explorer module: 3D Model API records (model3d/all) */
  explorerModels?: Array<{
    id?: string;
    model_url?: string;
    location?: { lat: number; lng: number };
    elevation?: number;
    bearing?: number;
    scale?: number;
  }>;
}

export type CesiumLightMode = 'day' | 'night';

export type CesiumViewerHandle = {
  destroy: () => void;
  resize: () => void;
  setImagery: (layerId: CesiumImageryId) => void;
  setLightMode: (mode: CesiumLightMode) => void;
  syncFromMapbox: (center: [number, number], zoom: number) => void;
  getCameraForMapbox: () => { center: [number, number]; zoom: number };
};

export async function createCesiumViewer(
  options: CesiumViewerOptions
): Promise<CesiumViewerHandle | null> {
  await loadCesium();
  const Cesium = (window as any).Cesium;
  if (!Cesium) return null;

  const container = document.getElementById(options.containerId);
  if (!container) return null;

  const altitude = 38000000 / Math.pow(2, options.zoom);
  const provider = getImageryProvider(Cesium, options.imageryLayerId);

  // Token Cesium ion cho địa hình 3D (đồi núi, lồi lõm)
  if (env.CESIUM_ION_TOKEN) {
    Cesium.Ion.defaultAccessToken = env.CESIUM_ION_TOKEN;
  }

  const viewerOptions: Record<string, unknown> = {
    baseLayerPicker: false,
    geocoder: false,
    homeButton: false,
    sceneModePicker: false,
    selectionIndicator: false,
    infoBox: false,
    timeline: false,
    animation: false,
    navigationHelpButton: false,
    fullscreenButton: false,
    creditContainer: document.createElement('div'),
    requestRenderMode: false,
    baseLayer: new Cesium.ImageryLayer(provider)
  };

  // Bật địa hình 3D (Cesium World Terrain) - đồi núi, lồi lõm
  if (env.CESIUM_ION_TOKEN && Cesium.Terrain?.fromWorldTerrain) {
    viewerOptions.terrain = Cesium.Terrain.fromWorldTerrain({
      requestVertexNormals: true
    });
  } else if (env.CESIUM_ION_TOKEN && Cesium.createWorldTerrain) {
    viewerOptions.terrainProvider = Cesium.createWorldTerrain({
      requestVertexNormals: true
    });
  }

  let viewer: any;
  try {
    viewer = new Cesium.Viewer(options.containerId, viewerOptions);
  } catch (e) {
    console.error('Cesium Viewer init error:', e);
    return null;
  }

  // Địa hình 3D: phóng đại độ cao để thấy rõ đồi núi, bật lighting
  if (viewerOptions.terrain || viewerOptions.terrainProvider) {
    viewer.scene.globe.terrainExaggeration = 1.5;
    viewer.scene.globe.enableLighting = true;
  } else {
    viewer.scene.globe.enableLighting = false;
  }
  viewer.scene.skyAtmosphere.show = true;
  viewer.scene.fog.enabled = true;

  // Cố định thời gian - không tự động theo giờ thực
  viewer.clock.shouldAnimate = false;

  viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(
      options.center[0],
      options.center[1],
      Math.max(altitude, 100)
    )
  });

  let dataSource: any = null;
  if (options.geojson && Object.keys(options.geojson).length > 0) {
    try {
      dataSource = await Cesium.GeoJsonDataSource.load(options.geojson, {
        clampToGround: true
      });
      viewer.dataSources.add(dataSource);
    } catch (_e) {
      // Ignore GeoJSON load errors
    }
  }

  // Load Explorer 3D models (GLB) as Cesium.Model primitives.
  // This uses the API described in `maps.dthub.cloud/api3dtile.md` (module 1: /model3d/all).
  const loadedExplorerModels: any[] = [];
  if (options.explorerModels && options.explorerModels.length > 0) {
    const explorerBaseUrl = 'https://explorer.dthub.cloud';

    // Load a limited number to keep interaction responsive.
    const modelsToLoad = options.explorerModels.slice(0, 40);

    for (const m of modelsToLoad) {
      const lat = m?.location?.lat;
      const lng = m?.location?.lng;
      const modelUrlRaw = m?.model_url;
      if (lat == null || lng == null || !modelUrlRaw) continue;

      // In Explorer DB, `model_url` looks like:
      //   TerriaMap/wwwroot/3dmodel_api/<uuid>.glb
      // but the files are reachable at:
      //   https://explorer.dthub.cloud/3dmodel_api/<uuid>.glb
      const normalized = modelUrlRaw.replace(/^TerriaMap\/wwwroot\//, '').replace(/^\//, '');
      const url = `${explorerBaseUrl}/${normalized}`;

      const elevation = m.elevation ?? 0;
      const bearingDeg = m.bearing ?? 0;
      // Explorer model scale is often tuned for their own renderer; for Cesium visibility,
      // we apply a multiplier and a minimum pixel size.
      const scale = (m.scale ?? 1) * 10;

      const position = Cesium.Cartesian3.fromDegrees(lng, lat, elevation);
      const headingPitchRoll = new Cesium.HeadingPitchRoll(
        Cesium.Math.toRadians(bearingDeg),
        0,
        0
      );
      const modelMatrix = Cesium.Transforms.headingPitchRollToFixedFrame(
        position,
        headingPitchRoll
      );

      // Fire-and-forget loading to avoid blocking the initial viewer render.
      const maybeModel = Cesium.Model.fromGltf({
        url,
        modelMatrix,
        scale,
        asynchronous: true,
        // Ensure small models are still rendered at far distances.
        minimumPixelSize: 64
      } as any);

      const attach = (model: any) => {
        try {
          viewer.scene.primitives.add(model);
          loadedExplorerModels.push(model);
          viewer.scene.requestRender();
        } catch (e) {
          console.warn('Failed to attach explorer model to Cesium scene:', url, e);
        }
      };

      if (maybeModel && typeof maybeModel.then === 'function') {
        (maybeModel as Promise<any>)
          .then((model) => attach(model))
          .catch((err: any) => {
            console.warn('Failed to load explorer glb model:', url, err);
          });
      } else {
        attach(maybeModel);
      }
    }
  }

  return {
    destroy() {
      if (dataSource) viewer.dataSources.remove(dataSource);
      loadedExplorerModels.forEach((m) => {
        try {
          m?.destroy?.();
        } catch (_e) {
          // ignore
        }
      });
      viewer.destroy();
    },
    resize() {
      try {
        viewer.resize();
      } catch (_e) {
        // ignore
      }
    },
    setImagery(layerId: CesiumImageryId) {
      viewer.imageryLayers.removeAll();
      viewer.imageryLayers.addImageryProvider(
        getImageryProvider(Cesium, layerId)
      );
    },
    setLightMode(mode: 'day' | 'night') {
      const now = new Date();
      const hour = mode === 'day' ? 12 : 0;
      const jd = Cesium.JulianDate.fromDate(
        new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, 0, 0)
      );
      viewer.clock.currentTime = jd;
    },
    syncFromMapbox(center: [number, number], zoom: number) {
      const alt = 38000000 / Math.pow(2, zoom);
      viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(
          center[0],
          center[1],
          Math.max(alt, 100)
        )
      });
    },
    getCameraForMapbox() {
      const pos = viewer.camera.positionCartographic;
      const lat = Cesium.Math.toDegrees(pos.latitude);
      const lng = Cesium.Math.toDegrees(pos.longitude);
      const altitude = pos.height;
      const zoom = Math.round(
        Math.log2(38000000 / Math.max(altitude, 100))
      );
      return {
        center: [lng, lat],
        zoom: Math.max(1, Math.min(zoom, 20))
      };
    }
  };
}
