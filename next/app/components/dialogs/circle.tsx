import { CircleIcon } from '@radix-ui/react-icons';
import { convertLength, type Units } from '@turf/helpers';
import { DialogHeader } from 'app/components/dialog';
import SimpleDialogActions from 'app/components/dialogs/simple_dialog_actions';
import { UnitOptionsGroups } from 'app/components/unit_select';
import { useZoomTo } from 'app/hooks/use_zoom_to';
import { type ICircleProp, makeCircleNative } from 'app/lib/circle';
import { GROUPED_UNIT_OPTIONS } from 'app/lib/constants';
import { newFeatureId } from 'app/lib/id';
import { usePersistence } from 'app/lib/persistence/context';
import { Field, Form, Formik } from 'formik';
import { captureException } from 'integrations/errors';
import { useSetAtom } from 'jotai';
import { USelection } from 'state';
import { type DialogStateCircle, dialogAtom } from 'state/dialog_state';
import { DialogHelpers } from 'state/dialog_helpers';
import { CIRCLE_TYPE } from 'state/mode';
import {
  Hint,
  StyledField,
  StyledLabelSpan,
  styledInlineA,
  styledSelect
} from '../elements';

export function CircleDialog({
  modal,
  onClose
}: {
  modal: DialogStateCircle;
  onClose: () => void;
}) {
  const rep = usePersistence();
  const transact = rep.useTransact();
  const { position } = modal;
  const zoomTo = useZoomTo();
  const setDialogState = useSetAtom(dialogAtom);

  return (
    <>
      <DialogHeader title="Hình tròn" titleIcon={CircleIcon} />
      <Formik
        initialValues={{
          units: 'meters' as Units,
          type: CIRCLE_TYPE.GEODESIC,
          radius: 1
        }}
        onSubmit={async (values) => {
          const properties: ICircleProp = {
            '@circle': {
              type: values.type,
              center: position
            }
          };
          const id = newFeatureId();

          const geometry = makeCircleNative({
            center: position,
            value:
              values.type === CIRCLE_TYPE.GEODESIC
                ? convertLength(values.radius, values.units, 'radians')
                : values.radius,
            type: values.type
          });

          await transact({
            note: 'Drew a feature',
            putFeatures: [
              {
                id,
                feature: {
                  type: 'Feature',
                  // @ts-expect-error fixme, invalid type error
                  properties,
                  geometry
                }
              }
            ],
            track: 'create-circle-dialog'
          })
            .catch((e) => captureException(e))
            .then(() => {
              return zoomTo(USelection.single(id));
            })
            .finally(() => {
              onClose();
            });
        }}
      >
        {({ values }) => {
          return (
            <Form className="space-y-4">
              <div className="grid grid-cols-3 gap-x-2">
                <label className="block">
                  <div>
                    <StyledLabelSpan>
                      Loại
                      <span className="w-2 inline-flex"></span>
                      <Hint>
                        Hình tròn trắc địa có bán kính thực tế. Hình tròn
                        Mercator hiển thị đúng dạng tròn trên bản đồ. Hình tròn
                        theo độ có bán kính tính bằng độ thập phân.
                        <span
                          onClick={() => {
                            setDialogState(DialogHelpers.circleTypes());
                          }}
                          className={styledInlineA}
                        >
                          Xem thêm tài liệu.
                        </span>
                      </Hint>
                    </StyledLabelSpan>
                  </div>
                  <Field
                    as="select"
                    name="type"
                    className={`${styledSelect({ size: 'sm' })} w-full`}
                  >
                    {Object.values(CIRCLE_TYPE).map((type) => {
                      const labels: Record<string, string> = {
                        Mercator: 'Mercator',
                        Geodesic: 'Trắc địa',
                        Degrees: 'Độ'
                      };
                      return (
                        <option key={type} value={type}>
                          {labels[type] ?? type}
                        </option>
                      );
                    })}
                  </Field>
                </label>
                <label className="block">
                  <div>
                    <StyledLabelSpan>Bán kính</StyledLabelSpan>
                  </div>
                  <StyledField name="radius" className="w-full" type="number" />
                </label>

                {values.type === CIRCLE_TYPE.DEGREES ? (
                  <div className="pt-7 text-sm">Độ thập phân</div>
                ) : values.type === CIRCLE_TYPE.MERCATOR ? (
                  <div className="pt-7 text-sm">Mét Mercator</div>
                ) : (
                  <label className="block">
                    <div>
                      <StyledLabelSpan>Đơn vị</StyledLabelSpan>
                    </div>
                    <Field
                      as="select"
                      name="units"
                      className={`${styledSelect({ size: 'sm' })} w-full`}
                    >
                      <UnitOptionsGroups groups={GROUPED_UNIT_OPTIONS.length} />
                    </Field>
                  </label>
                )}
              </div>
              <div className="flex flex-col sm:flex-row-reverse space-y-2 sm:space-y-0 sm:gap-x-3">
                <SimpleDialogActions
                  variant="xs"
                  action="Vẽ hình tròn"
                  onClose={onClose}
                />
              </div>
            </Form>
          );
        }}
      </Formik>
    </>
  );
}
