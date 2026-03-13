import { DownloadIcon } from '@radix-ui/react-icons';
import type { Root } from '@tmcw/togeojson';
import { DialogHeader } from 'app/components/dialog';
import SimpleDialogActions from 'app/components/dialogs/simple_dialog_actions';
import * as E from 'app/components/elements';
import { SelectFileType } from 'app/components/fields';
import { useRootItems } from 'app/components/panels/feature_editor/feature_editor_folder/math';
import {
  DEFAULT_EXPORT_GEOJSON_OPTIONS,
  DEFAULT_IMPORT_OPTIONS,
  type ExportedData,
  type ExportOptions,
  type FileType,
  findType,
  fromGeoJSON
} from 'app/lib/convert';
import { lib } from 'app/lib/worker';
import { Field, Form, Formik, type FormikHelpers } from 'formik';
import { captureException } from 'integrations/errors';
import { useAtomValue, useSetAtom } from 'jotai';
import { Collapsible as C } from 'radix-ui';
import toast from 'react-hot-toast';
import { dataAtom, fileInfoAtom } from 'state/jotai';
import type { FeatureMap } from 'types';

function fallbackSave(result: ExportedData, type: FileType) {
  const a = document.createElement('a');
  a.download = `untitled${type.extensions[0] || ''}`;
  a.href = URL.createObjectURL(result.result.blob);
  a.addEventListener('click', () => {
    // `setTimeout()` due to
    // https://github.com/LLK/scratch-gui/issues/1783#issuecomment-426286393
    setTimeout(() => URL.revokeObjectURL(a.href), 30 * 1000);
  });
  a.click();
}

function CSVOptions({
  root,
  featureMap,
  values
}: {
  root: Root;
  featureMap: FeatureMap;
  values: ExportOptions;
}) {
  const omittedFeatureCount = 0;

  return (
    <div className="space-y-3">
      <label className="block">
        <div>
          <E.StyledLabelSpan>Biểu diễn hình học</E.StyledLabelSpan>
        </div>
        <Field
          as="select"
          className={E.styledSelect({ size: 'sm' })}
          name="csvOptions.kind"
        >
          <option value="lonlat">Cột kinh độ & vĩ độ</option>
          <option value="wkt">Cột WKT</option>
          <option value="geojson">Cột GeoJSON</option>
          <option value="polyline">Cột Polyline</option>
        </Field>
      </label>
      {values.csvOptions?.kind === 'lonlat' && omittedFeatureCount ? (
        <E.TextWell variant="destructive">
          Xuất CSV dạng "Cột kinh độ & vĩ độ" chỉ bao gồm Point & MultiPoint.
          Xuất này sẽ thiếu {omittedFeatureCount} đối tượng. Để xuất đầy đủ,
          chọn Biểu diễn hình học khác.
        </E.TextWell>
      ) : null}
      {values.csvOptions?.kind === 'polyline' ? (
        <E.TextWell variant="destructive">
          Xuất dạng polyline chỉ bao gồm LineString, vì các hình học khác
          không có biểu diễn dạng polyline mã hóa.
        </E.TextWell>
      ) : null}
    </div>
  );
}

export function GeoJSONOptions() {
  return (
    <>
      <div className="space-y-1">
        <label className="flex items-center">
          <E.FieldCheckbox type="checkbox" name="geojsonOptions.truncate" />
          <div className="pl-2 text-sm">Làm tròn tọa độ</div>
        </label>
        <E.TextWell>
          Giới hạn độ chính xác tọa độ 6 chữ số thập phân, độ chính xác ~10cm.
        </E.TextWell>
      </div>
      <div className="space-y-1">
        <label className="flex items-center">
          <E.FieldCheckbox type="checkbox" name="geojsonOptions.indent" />
          <div className="pl-2 text-sm">Canh lề & định dạng</div>
        </label>
        <E.TextWell>
          Làm file dễ đọc hơn bằng thụt lề và xuống dòng.
        </E.TextWell>
      </div>
      <div className="space-y-1">
        <label className="flex items-center">
          <E.FieldCheckbox type="checkbox" name="geojsonOptions.addBboxes" />
          <div className="pl-2 text-sm">Thêm BBOX vào đối tượng</div>
        </label>
        <E.TextWell>
          Thêm thuộc tính <code>bbox</code> vào mỗi Feature. Hữu ích khi ứng
          dụng khác cần tăng tốc tìm kiếm và lập chỉ mục.
        </E.TextWell>
      </div>
      <C.Root>
        <C.Trigger asChild>
          <E.Button size="xs">Tùy chọn nâng cao</E.Button>
        </C.Trigger>

        <C.Content className="space-y-2 pl-2 pt-4">
          <div className="space-y-1">
            <label className="flex items-center">
              <Field
                as="select"
                className={E.styledSelect({ size: 'sm' })}
                name="geojsonOptions.winding"
              >
                <option value="RFC7946">RFC7946</option>
                <option value="d3">D3</option>
              </Field>
              <div className="pl-2 text-sm">Thứ tự winding</div>
            </label>
            <E.TextWell>
              Tùy chọn nâng cao: mặc định theo chuẩn GeoJSON. Dùng D3 nếu cần
              tương thích với d3-geo. Thường nên dùng mặc định.
            </E.TextWell>
          </div>

          <div className="space-y-1">
            <label className="flex items-center">
              <E.FieldCheckbox
                type="checkbox"
                name="geojsonOptions.includeId"
              />
              <div className="pl-2 text-sm">Bao gồm @id</div>
            </label>
            <E.TextWell>
              Thêm thuộc tính <code>@id</code> vào mỗi Feature.
            </E.TextWell>
          </div>
        </C.Content>
      </C.Root>
    </>
  );
}

export function ExportDialog({ onClose }: { onClose: () => void }) {
  const data = useAtomValue(dataAtom);

  const root = useRootItems(data);
  const setFileInfo = useSetAtom(fileInfoAtom);

  async function onSubmit(
    exportOptions: ExportOptions,
    helpers: FormikHelpers<ExportOptions>
  ) {
    const { fileSave, supported } = await import('browser-fs-access');

    try {
      const type = findType(exportOptions.type);
      // TODO: remove this workaround.
      if (supported) {
        const either = await lib.fromGeoJSON(data, exportOptions);

        if (either.isLeft()) {
          either.ifLeft((error) => {
            helpers.setErrors({
              type: error.message
            });
          });
          return;
        }

        const res = either
          .map((result) => result.result.blob)
          .orDefaultLazy(() => new Blob());

        try {
          const newHandle = await fileSave(
            res,
            {
              extensions: type.extensions,
              description: 'Lưu file',
              mimeTypes: ['application/octet-stream']
            },
            null
          );
          if (newHandle) {
            setFileInfo({ handle: newHandle, options: exportOptions });
          }
        } catch (e) {
          captureException(e);
        }
      } else {
        await fromGeoJSON(data, exportOptions)
          .ifRight((result) => {
            const type = findType(exportOptions.type);
            fallbackSave(result, type);
          })
          .ifLeft((error) => {
            helpers.setErrors({
              type: error.message
            });
          })
          .run();
      }
      toast.success('Đã lưu');
      onClose();
    } catch (_e) {
      // Expected
      // console.error(e);
      // console.log("A user went to save a file but cancelled it");
    }
  }

  const featureCount = root.children.length;
  const dialogTitle =
    featureCount === 1
      ? `Xuất 1 đối tượng`
      : `Xuất ${featureCount} đối tượng`;

  return (
    <>
      <DialogHeader title={dialogTitle} titleIcon={DownloadIcon} />
      <Formik
        onSubmit={onSubmit}
        initialValues={{
          type: 'geojson',
          geojsonOptions: DEFAULT_EXPORT_GEOJSON_OPTIONS,
          csvOptions: DEFAULT_IMPORT_OPTIONS.csvOptions
        }}
      >
        {({ values }) => {
          return (
            <Form>
              <div>
                <div className="space-y-4">
                  <SelectFileType exportable />
                  {values.type === 'geojson' ? <GeoJSONOptions /> : null}
                  {values.type === 'csv' ? (
                    <CSVOptions
                      root={root}
                      featureMap={data.featureMap}
                      values={values}
                    />
                  ) : null}
                </div>
                <SimpleDialogActions onClose={onClose} action="Xuất" />
              </div>
            </Form>
          );
        }}
      </Formik>
    </>
  );
}
