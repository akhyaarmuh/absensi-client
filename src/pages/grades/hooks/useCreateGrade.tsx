import { useCallback, useRef, useState, type ChangeEventHandler } from 'react';
import { create, type CreateRequest } from '../../../lib/api/GradeApi';
import { APIError, type ErrorData422 } from '../../../lib/api';

const initialForm = { name: '' };

const useCreateGrade = (reload: () => Promise<void>) => {
  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CreateRequest>(initialForm);
  const [formError, setFormError] = useState<ErrorData422>({});
  const formRef = useRef<HTMLFormElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState('');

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
        await create(form);
        await reload();
        setForm(initialForm);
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
        setTimeout(() => {
          firstInputRef.current?.focus();
        }, 10);
      }
    },
    [form, firstInputRef],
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
    firstInputRef,
  };
};

export default useCreateGrade;
