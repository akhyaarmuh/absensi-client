import { useEffect, useState } from 'react';
import { get, type UpdateRequest } from '../../../lib/api/SchoolApi';
import { APIError, type ErrorData422 } from '../../../lib/api';

const useSchoolSetting = () => {
  const [isLoading, setLoading] = useState(true);
  const [form, setForm] = useState<UpdateRequest>({ name: '', address: '' });
  const [formError, setFormError] = useState<ErrorData422>({});
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const laodData = async () => {
      try {
        const { data } = await get('');
        setForm(data);
      } catch (error) {
        if (error instanceof APIError) {
          setErrorMessage(error.message);
        } else if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Terjadi kesalahan');
        }
      } finally {
        setLoading(false);
      }
    };

    laodData();
  }, []);

  return { isLoading, form, formError, errorMessage };
};

export default useSchoolSetting;
