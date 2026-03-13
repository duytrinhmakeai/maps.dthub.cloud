import { env } from 'app/lib/env_client';

const defaults = {
  type: 'MAPBOX',
  token: env.MAPBOX_TOKEN
} as const;

/** Tile coords for thumbnail preview (Đà Nẵng, zoom 14) */
const PREVIEW_TILE = { z: 14, x: 13121, y: 8712 };

export type StyleConfigTemplate = {
  name: string;
  url?: string;
  json?: mapboxgl.Style;
  /** Direct tile URL for raster basemap thumbnail (no {z}/{x}/{y}) */
  previewUrl?: string;
};

const STYLES: Record<string, StyleConfigTemplate> = {
  STANDARD_LIGHT: {
    name: 'Sáng chuẩn',
    json: {
      version: 8,
      sources: {},
      layers: [],
      imports: [
        {
          id: 'basemap',
          url: 'mapbox://styles/mapbox/standard',
          config: {
            theme: 'monochrome'
          }
        }
      ]
    },
    ...defaults
  },
  STANDARD_DARK: {
    name: 'Tối chuẩn',
    json: {
      version: 8,
      sources: {},
      layers: [],
      imports: [
        {
          id: 'basemap',
          url: 'mapbox://styles/mapbox/standard',
          config: {
            theme: 'monochrome',
            lightPreset: 'night'
          }
        }
      ]
    },
    ...defaults
  },
  STANDARD_SATELLITE: {
    name: 'Vệ tinh chuẩn',
    json: {
      version: 8,
      sources: {},
      layers: [],
      imports: [
        {
          id: 'basemap',
          url: 'mapbox://styles/mapbox/standard-satellite'
        }
      ]
    },
    ...defaults
  },
  STANDARD: {
    name: 'Chuẩn',
    json: {
      version: 8,
      sources: {},
      layers: [],
      imports: [
        {
          id: 'basemap',
          url: 'mapbox://styles/mapbox/standard'
        }
      ]
    },
    ...defaults
  },
  OUTDOORS: {
    name: 'Ngoài trời',
    url: 'mapbox://styles/mapbox/outdoors-v11',
    ...defaults
  },
  OSM: {
    name: 'OSM',
    previewUrl: `https://tile.openstreetmap.org/${PREVIEW_TILE.z}/${PREVIEW_TILE.x}/${PREVIEW_TILE.y}.png`,
    json: {
      version: 8,
      sources: {
        'osm-tiles': {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution:
            '© OpenStreetMap contributors, CC-BY-SA. Tiles courtesy of OpenStreetMap France'
        }
      },
      layers: [
        {
          id: 'osm-tiles',
          type: 'raster',
          source: 'osm-tiles',
          minzoom: 0,
          maxzoom: 19
        }
      ]
    },
    ...defaults
  },
  GOOGLE: {
    name: 'Google',
    previewUrl: `https://mt0.google.com/vt/lyrs=m&x=${PREVIEW_TILE.x}&y=${PREVIEW_TILE.y}&z=${PREVIEW_TILE.z}`,
    json: {
      version: 8,
      sources: {
        'google-tiles': {
          type: 'raster',
          tiles: [
            'https://mt0.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
            'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
            'https://mt2.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
            'https://mt3.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
          ],
          tileSize: 256,
          attribution: '© Google'
        }
      },
      layers: [
        {
          id: 'google-tiles',
          type: 'raster',
          source: 'google-tiles',
          minzoom: 0,
          maxzoom: 22
        }
      ]
    },
    ...defaults
  },
  GOOGLE_SATELLITE: {
    name: 'Google Vệ tinh',
    previewUrl: `https://mt0.google.com/vt/lyrs=s&x=${PREVIEW_TILE.x}&y=${PREVIEW_TILE.y}&z=${PREVIEW_TILE.z}`,
    json: {
      version: 8,
      sources: {
        'google-sat-tiles': {
          type: 'raster',
          tiles: [
            'https://mt0.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
            'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
            'https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
            'https://mt3.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
          ],
          tileSize: 256,
          attribution: '© Google'
        }
      },
      layers: [
        {
          id: 'google-sat-tiles',
          type: 'raster',
          source: 'google-sat-tiles',
          minzoom: 0,
          maxzoom: 22
        }
      ]
    },
    ...defaults
  },
  ARCGIS: {
    name: 'ArcGIS',
    previewUrl: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${PREVIEW_TILE.z}/${PREVIEW_TILE.y}/${PREVIEW_TILE.x}`,
    json: {
      version: 8,
      sources: {
        'arcgis-tiles': {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
          ],
          tileSize: 256,
          attribution: '© Esri'
        }
      },
      layers: [
        {
          id: 'arcgis-tiles',
          type: 'raster',
          source: 'arcgis-tiles',
          minzoom: 0,
          maxzoom: 19
        }
      ]
    },
    ...defaults
  },
  ARCGIS_SATELLITE: {
    name: 'ArcGIS Vệ tinh',
    previewUrl: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${PREVIEW_TILE.z}/${PREVIEW_TILE.y}/${PREVIEW_TILE.x}`,
    json: {
      version: 8,
      sources: {
        'arcgis-sat-tiles': {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
          ],
          tileSize: 256,
          attribution: '© Esri'
        }
      },
      layers: [
        {
          id: 'arcgis-sat-tiles',
          type: 'raster',
          source: 'arcgis-sat-tiles',
          minzoom: 0,
          maxzoom: 19
        }
      ]
    },
    ...defaults
  },
  MAP4D: {
    name: 'Map4D',
    previewUrl: `https://rtile.Map4D.vn/all/2d/${PREVIEW_TILE.z}/${PREVIEW_TILE.x}/${PREVIEW_TILE.y}.png`,
    json: {
      version: 8,
      sources: {
        'map4d-tiles': {
          type: 'raster',
          tiles: ['https://rtile.Map4D.vn/all/2d/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© Map4D'
        }
      },
      layers: [
        {
          id: 'map4d-tiles',
          type: 'raster',
          source: 'map4d-tiles',
          minzoom: 0,
          maxzoom: 20
        }
      ]
    },
    ...defaults
  }
};

export default STYLES;
