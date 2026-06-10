import { useCallback, useEffect, useState } from 'react';
import { remove } from '../../../lib/api/GradeApi';
import { APIError } from '../../../lib/api';

const useRemoveGrade = (id: string, reload: () => Promise<void>) => {
  const [isSubmitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (errorMessage) setErrorMessage('');
  }, [id]);

  const handleSubmit = useCallback(async () => {
    try {
      setSubmitting(true);
      setErrorMessage('');
      await remove(id);
      await reload();

      const dialog = document.querySelector('#remove_modal') as HTMLDialogElement;
      dialog.close();
    } catch (error) {
      if (error instanceof APIError) {
        setErrorMessage(error.message);
      } else if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('Terjadi kesalahan');
      }
    } finally {
      setSubmitting(false);
    }
  }, [id]);

  return {
    handleSubmit,
    isSubmitting,
    errorMessage,
  };
};

export default useRemoveGrade;
