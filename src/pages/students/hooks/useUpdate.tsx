import type { SingleValue } from 'react-select';
import { APIError, type ErrorData422 } from '../../../lib/api';
import { update, get, updateImage, type UpdateRequest } from '../../../lib/api/StudentApi';
import { useCallback, useEffect, useRef, useState, type ChangeEventHandler } from 'react';
import type { SelectOption } from '../../../components/ReactSelect/selectTheme';
import type { Gender, GenderLabel, SelectOptions, SelectValue } from '../../../types';
import { mySwal } from '../../../lib/sweetalert2';

const initialForm: UpdateRequest = {
  nis: '',
  full_name: '',
  gender: 'male',
  date_of_birth: '',
  grade_id: '',
  phone_number: '',
  address: '',
};

const genderOptions: SelectOptions<Gender, GenderLabel> = [
  { value: 'male', label: 'Laki-laki' },
  { value: 'female', label: 'Perempuan' },
];

const useUpdate = (id: string, reload: () => Promise<void>, gradeOptions: SelectOptions) => {
  const [isLoading, setLoading] = useState(true);
  const [isSubmitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<UpdateRequest>(initialForm);
  const [formError, setFormError] = useState<ErrorData422>({});
  const formRef = useRef<HTMLFormElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [image, setImage] = useState<File | null>(null);
  const [oldImage, setOldImage] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [gender, setGender] = useState<SelectValue<Gender, GenderLabel>>(null);
  const [grade, setGrade] = useState<SelectValue>(null);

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
        setGender(
          data.gender === 'male'
            ? { value: 'male', label: 'Laki-laki' }
            : { value: 'female', label: 'Perempuan' },
        );
        setGrade(gradeOptions.find((v) => v.value === data.grade_id)!);
        setImage(null);
        data.image ? setOldImage(data.image) : setOldImage(null);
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
  }, [id]);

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
        await update(id, form);
        if (image) await updateImage(id, image);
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
    isLoading,
    oldImage,
  };
};

export default useUpdate;
