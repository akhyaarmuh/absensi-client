import type { SingleValue } from 'react-select';
import { APIError, type ErrorData422 } from '../../../lib/api';
import { create, uploadImage, type CreateRequest } from '../../../lib/api/StudentApi';
import { useCallback, useEffect, useRef, useState, type ChangeEventHandler } from 'react';
import type { SelectOption } from '../../../components/ReactSelect/selectTheme';
import type { Gender, GenderLabel, SelectOptions, SelectValue } from '../../../types';

const initialForm: CreateRequest = {
  nis: '',
  full_name: '',
  gender: 'male',
  date_of_birth: '',
  grade_id: '',
  phone_number: '',
  address: '',
};

const initialGender: SelectValue<Gender, GenderLabel> = { value: 'male', label: 'Laki-laki' };

const genderOptions: SelectOptions<Gender, GenderLabel> = [
  { value: 'male', label: 'Laki-laki' },
  { value: 'female', label: 'Perempuan' },
];

const useCreate = (reload: () => Promise<void>) => {
  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CreateRequest>(initialForm);
  const [formError, setFormError] = useState<ErrorData422>({});
  const formRef = useRef<HTMLFormElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [gender, setGender] = useState<SelectValue<Gender, GenderLabel>>(initialGender);
  const [grade, setGrade] = useState<SelectValue>(null);

  useEffect(() => {
    if (!image) {
      setPreview('');
      return;
    }

    const url = URL.createObjectURL(image);

    setPreview(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [image]);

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
        const { data } = await create(form);

        if (image) await uploadImage(data.id, image);

        await reload();
        setForm({ ...initialForm, gender: gender?.value!, grade_id: grade?.value! });
        setImage(null);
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
    [form, firstInputRef, image],
  );

  const trigggerSubmit = useCallback(() => {
    formRef.current?.requestSubmit();
  }, [formRef]);

  const changeGender = useCallback((e: SingleValue<SelectOption>) => {
    if (e) {
      setGender(e as SelectValue<Gender, GenderLabel>);
      setForm((prev) => ({ ...prev, gender: e.value as Gender }));
    }
  }, []);

  const changeGrade = useCallback((e: SingleValue<SelectOption>) => {
    if (e) {
      setGrade(e as SelectValue);
      setForm((prev) => ({ ...prev, grade_id: e.value }));
    }
  }, []);

  const changeImage = useCallback((value: File | null) => {
    setImage(value);
  }, []);

  return {
    form,
    formRef,
    handleSubmit,
    trigggerSubmit,
    handleChangeForm,
    isSubmitting,
    errorMessage,
    firstInputRef,
    formError,
    genderOptions,
    gender,
    changeGender,
    grade,
    changeGrade,
    preview,
    changeImage,
  };
};

export default useCreate;
