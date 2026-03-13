import { GlobeIcon } from '@radix-ui/react-icons';
import { DialogHeader } from 'app/components/dialog';
import SimpleDialogActions from 'app/components/dialogs/simple_dialog_actions';
import { styledInlineA, TextWell } from 'app/components/elements';
import { InlineError } from 'app/components/inline_error';
import { LabeledTextField } from 'app/core/components/LabeledTextField';
import { MB_TO_BYTES } from 'app/lib/constants';
import { t } from 'app/lib/locale';
import { Form, Formik } from 'formik';
import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { dialogAtom } from 'state/dialog_state';
import { DialogHelpers } from 'state/dialog_helpers';

interface UrlValue {
  url: string;
}

const MB_LIMIT = 5;

export function ImportURLDialog({ onClose }: { onClose: () => void }) {
  const [formError, setFormError] = useState<string | null>(null);
  const setDialogState = useSetAtom(dialogAtom);

  return (
    <>
      <DialogHeader title="Nhập từ URL" titleIcon={GlobeIcon} />
      <Formik<UrlValue>
        onSubmit={async function onSubmit({ url }) {
          try {
            const res = await fetch(url);
            const buffer = await res.arrayBuffer();
            if (buffer.byteLength > MB_TO_BYTES * MB_LIMIT) {
              setFormError(
                `${t('Files over ')}${MB_LIMIT} ${t('MB are not supported for URL input.')}`
              );
              return;
            }
            setDialogState(
              DialogHelpers.import([
                {
                  type: 'file',
                  file: new File([buffer], url.split('/').pop() || '', {
                    type: res.headers.get('Content-Type') || ''
                  })
                }
              ])
            );
          } catch (_e) {
            setFormError(t('Could not load data from that URL.'));
          }
        }}
        initialValues={{
          url: ''
        }}
      >
        <Form>
          <LabeledTextField type="url" label={t('URL')} name="url" />
          <div className="space-y-2">
            {formError && <InlineError>{formError}</InlineError>}
            <TextWell>
              Tải dữ liệu từ URL. URL phải công khai và hỗ trợ{' '}
              <a
                className={styledInlineA}
                href="https://enable-cors.org/"
                target="_blank"
                rel="noreferrer"
              >
                CORS
              </a>
              .
            </TextWell>
            <TextWell>
              Có thể dùng <code>?load=URL</code> để bỏ qua hộp thoại này.
            </TextWell>
          </div>
          <SimpleDialogActions onClose={onClose} action="Tải" />
        </Form>
      </Formik>
    </>
  );
}
