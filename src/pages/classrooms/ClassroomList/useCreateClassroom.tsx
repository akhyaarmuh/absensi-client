import { useCallback, useEffect, useRef, useState } from 'react';
import type { CreateRequest } from '../../../lib/api/ClassroomApi';
import type { SelectOption } from '../../../components/ReactSelect/selectTheme';

export const useCreateClassroom = () => {
  const [isLoading, setLoading] = useState(true);
  const [form, setForm] = useState<CreateRequest>({ name: '', grade_id: '', academic_year: '' });
  const [gradeSelected, setGradeSelected] = useState<[] | SelectOption>([]);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleLoad = async () => {
      try {
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    handleLoad();
  }, []);

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = useCallback(
    (e) => {
      e.preventDefault();
    },
    [form],
  );

  const trigggerSubmit = useCallback(() => {
    formRef.current?.requestSubmit();
  }, [formRef]);

  return {
    form,
    formRef,
    handleSubmit,
    trigggerSubmit,
    gradeSelected,
  };
};

export default useCreateClassroom;
