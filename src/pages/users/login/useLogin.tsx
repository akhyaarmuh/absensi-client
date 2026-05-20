import { useCallback, useState, type ChangeEventHandler, type SubmitEventHandler } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { login, type LoginRequest } from '../../../lib/api/UserApi';
import { useLocalStorage } from 'react-use';
import { APIError } from '../../../lib/api';

const useLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setToken] = useLocalStorage('token');
  const [form, setForm] = useState<LoginRequest>({
    email: location.state?.email || '',
    password: '',
  });
  const [isShowPassword, setShowPassword] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      try {
        e.preventDefault();
        setErrorMessage('');
        setSubmitting(true);
        const { data } = await login(form);
        setToken(data.token);
        navigate('/dashboard');
      } catch (error) {
        if (error instanceof APIError) {
          setErrorMessage(error.message);
        } else if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage('Terjadi kesalahan');
        }
        setSubmitting(false);
      }
    },
    [form, navigate, setToken],
  );

  return {
    form,
    isShowPassword,
    setShowPassword,
    isSubmitting,
    errorMessage,
    handleChange,
    handleSubmit,
  };
};

export default useLogin;
