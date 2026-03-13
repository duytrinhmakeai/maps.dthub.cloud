export const env = {
  MAPBOX_TOKEN: import.meta.env.VITE_PUBLIC_MAPBOX_TOKEN,
  /** Cesium ion token cho địa hình 3D - lấy miễn phí tại https://ion.cesium.com/tokens */
  CESIUM_ION_TOKEN: import.meta.env.VITE_PUBLIC_CESIUM_ION_TOKEN as string | undefined
};
