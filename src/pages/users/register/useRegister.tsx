import { useCallback, useState, type ChangeEventHandler, type SubmitEventHandler } from 'react';
import { register, type RegisterRequest } from '../../../lib/api/UserApi';
import { APIError, type ErrorData422 } from '../../../lib/api';
import { useNavigate } from 'react-router';
import { mySwal } from '../../../lib/sweetalert2';

const useRegister = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterRequest>({
    full_name: '',
    email: '',
    password: '',
  });
  const [isShowPassword, setShowPassword] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<ErrorData422>({});
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback(
    (e) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      if (formError[name]?.errors.length >= 0)
        setFormError((prev) => ({ ...prev, [name]: { errors: [] } }));
    },
    [formError],
  );

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      try {
        e.preventDefault();
        setErrorMessage('');
        setSubmitting(true);
        const { data } = await register(form);
        navigate('/login', { state: { email: data.email } });
        mySwal({ titleText: 'Berhasil', text: 'Akun berhasil dibuat.', icon: 'success' });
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
        setSubmitting(false);
      }
    },
    [form, navigate],
  );

  return {
    form,
    isShowPassword,
    isSubmitting,
    formError,
    errorMessage,
    handleChange,
    handleSubmit,
    setShowPassword,
  };
};

export default useRegister;
