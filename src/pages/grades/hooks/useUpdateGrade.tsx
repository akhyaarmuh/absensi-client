import { useCallback, useEffect, useRef, useState, type ChangeEventHandler } from 'react';
import { get, update, type UpdateRequest } from '../../../lib/api/GradeApi';
import { APIError, type ErrorData422 } from '../../../lib/api';
import { mySwal } from '../../../lib/sweetalert2';

const initialForm = { name: '' };

const useUpdateGrade = (id: string, reload: () => Promise<void>) => {
  const [isLoading, setLoading] = useState(true);
  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<UpdateRequest>(initialForm);
  const [formError, setFormError] = useState<ErrorData422>({});
  const formRef = useRef<HTMLFormElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadData = async () => {
      const dialog = document.querySelector('#update_modal') as HTMLDialogElement;
      if (!dialog.open) return;

      try {
        setLoading(true);
        setFormError({});
        setErrorMessage('');
        const { data } = await get(id);
        setForm(data);
        setLoading(false);
        setTimeout(() => {
          firstInputRef.current?.focus();
        }, 10);
      } catch (error) {
        if (dialog) dialog.close();

        if (error instanceof APIError) {
          mySwal({ titleText: 'Ups...', text: error.message, icon: 'error' });
        } else if (error instanceof Error) {
          mySwal({ titleText: 'Ups...', text: error.message, icon: 'error' });
        } else {
          mySwal({ titleText: 'Ups...', text: 'Terjadi kesalahan', icon: 'error' });
        }

        setLoading(false);
      }
    };

    loadData();
  }, [id, firstInputRef]);

  const handleChangeForm: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback(
    (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      if (formError[name]?.errors.length >= 0)
        setFormError((prev) => ({ ...prev, [name]: { errors: [] } }));
    },
    [formError],
  );

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      try {
        e.preventDefault();
        setSubmitting(true);
        setErrorMessage('');
        await update(id, form);
        await reload();

        const dialog = document.querySelector('#update_modal') as HTMLDialogElement;
        dialog.close();
      } catch (error) {
        if (error instanceof APIError) {
          if (error.status === 422) {
            setFormError(error.data);
          } else {
            setErrorMessage(error.message);
          }
        } else if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Terjadi kesalahan');
        }
      } finally {
        setSubmitting(false);
      }
    },
    [id, form],
  );

  const trigggerSubmit = useCallback(() => {
    formRef.current?.requestSubmit();
  }, [formRef]);

  return {
    form,
    formRef,
    formError,
    handleSubmit,
    trigggerSubmit,
    handleChangeForm,
    isSubmitting,
    errorMessage,
    isLoading,
    firstInputRef,
  };
};

export default useUpdateGrade;
