import type { ConvertResult } from 'app/lib/convert/utils';
import type { FileGroups } from 'app/lib/group_files';
import type { SimplifySupportedGeometry } from 'app/lib/map_operations/simplify';
import type { IFeature, IWrappedFeature } from 'types';
import type {
  DialogStateImport,
  DialogStateCircle,
  DialogStateImportNotes,
  DialogStateCastProperty,
  DialogStateBuffer,
  DialogStateSimplify
} from './dialog_state';

/**
 * Centralized dialog configurations with their titles and descriptions.
 * This ensures consistent messaging across the app and makes updates easier.
 */
export const DIALOG_CONFIGS = {
  quickswitcher: {
    title: 'Tìm kiếm',
    description: 'Tìm địa điểm, địa chỉ, POI hoặc đối tượng'
  },
  export: {
    title: 'Xuất',
    description: 'Xuất đối tượng: chọn tùy chọn xuất'
  },
  about: {
    title: 'Giới thiệu',
    description: 'Về ứng dụng này'
  },
  from_url: {
    title: 'Nhập từ URL',
    description: 'Tải dữ liệu GeoJSON từ URL'
  },
  circle_types: {
    title: 'Loại hình tròn',
    description: 'Chọn phương pháp tạo hình tròn'
  }
} as const;

/**
 * Helper functions to create dialog states with proper typing.
 * These functions ensure that all required fields are provided and
 * maintain consistency across the application.
 */
export const DialogHelpers = {
  quickswitcher: () => ({
    type: 'quickswitcher' as const,
    ...DIALOG_CONFIGS.quickswitcher
  }),

  export: () => ({
    type: 'export' as const,
    ...DIALOG_CONFIGS.export
  }),

  about: () => ({
    type: 'about' as const,
    ...DIALOG_CONFIGS.about
  }),

  fromUrl: () => ({
    type: 'from_url' as const,
    ...DIALOG_CONFIGS.from_url
  }),

  circleTypes: () => ({
    type: 'circle_types' as const,
    ...DIALOG_CONFIGS.circle_types
  }),

  // Dialogs that require additional data
  import: (files: FileGroups): DialogStateImport => ({
    type: 'import',
    title: 'Nhập',
    description: 'Nhập dữ liệu từ tệp',
    files
  }),

  importNotes: (result: ConvertResult): DialogStateImportNotes => ({
    type: 'import_notes',
    title: 'Ghi chú nhập',
    description: 'Xem cảnh báo và ghi chú khi nhập',
    result
  }),

  castProperty: (column: string): DialogStateCastProperty => ({
    type: 'cast_property',
    title: 'Chuyển đổi thuộc tính',
    description: `Chuyển loại thuộc tính cho ${column}`,
    column
  }),

  buffer: (features: IWrappedFeature[]): DialogStateBuffer => ({
    type: 'buffer',
    title: 'Vùng đệm',
    description: 'Tạo vùng đệm cho đối tượng này',
    features
  }),

  simplify: (
    features: IWrappedFeature<IFeature<SimplifySupportedGeometry>>[]
  ): DialogStateSimplify => ({
    type: 'simplify',
    title: 'Đơn giản hóa',
    description: 'Đơn giản hóa hình học đối tượng',
    features
  }),

  circle: (position: Pos2): DialogStateCircle => ({
    type: 'circle',
    title: 'Tạo hình tròn',
    description: 'Cấu hình tham số hình tròn',
    position
  })
};
