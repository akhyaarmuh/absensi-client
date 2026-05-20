import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEventHandler,
  type SubmitEventHandler,
} from 'react';
import { getCurrent, updatePassword, updateProfile } from '../../../lib/api/UserApi';
import { mySwal } from '../../../lib/sweetalert2';
import { APIError, type ErrorData422 } from '../../../lib/api';

export type TabId = 'profile' | 'password';

const useProfileSettings = () => {
  const [isLoading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [isSubmitting, setSubmitting] = useState(false);
  const [role, setRole] = useState('');
  const profile = useRef({ full_name: '' });
  const confPassInput = useRef<HTMLInputElement>(null);

  const [profileForm, setProfileForm] = useState({ full_name: '' });
  const [profileFormError, setProfileFormError] = useState<ErrorData422>({});

  useEffect(() => {
    const handleLoad = async () => {
      try {
        const { data } = await getCurrent();
        profile.current = { full_name: data.full_name };
        setRole(data.role);
        setProfileForm({ full_name: data.full_name });
      } catch (error) {
        if (error instanceof APIError) {
          mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else if (error instanceof Error) {
          mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else {
          mySwal({
            titleText: 'Ups...',
            text: 'Terjadi kesalahan',
            icon: 'error',
          });
        }
      } finally {
        setLoading(false);
      }
    };

    handleLoad();
  }, []);

  const handleChangeProfile: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback(
    (e) => {
      const { name, value } = e.target;
      setProfileForm((prev) => ({ ...prev, [name]: value }));
      if (profileFormError[name]?.errors.length >= 0)
        setProfileFormError((prev) => ({ ...prev, [name]: { errors: [] } }));
    },
    [profileFormError],
  );
  const handleSubmitProfile: SubmitEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      try {
        e.preventDefault();

        if (profileForm.full_name === profile.current.full_name) return;

        setSubmitting(true);
        await updateProfile(profileForm);
        profile.current = { full_name: profileForm.full_name };
        mySwal({ titleText: 'Berhasil', text: 'Profil berhasil diperbarui.', icon: 'success' });
      } catch (error) {
        if (error instanceof APIError) {
          if (error.status === 422) {
            setProfileFormError(error.data);
          } else {
            mySwal({
              titleText: 'Ups...',
              text: error.message,
              icon: 'error',
            });
          }
        } else if (error instanceof Error) {
          mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else {
          mySwal({
            titleText: 'Ups...',
            text: 'Terjadi kesalahan',
            icon: 'error',
          });
        }
      } finally {
        setSubmitting(false);
      }
    },
    [profileForm],
  );

  const [passwordForm, setPasswordForm] = useState({ password: '', new_password: '' });
  const [passwordFormError, setPasswordFormError] = useState<ErrorData422>({});

  const handleChangePassword: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = useCallback(
    (e) => {
      const { name, value } = e.target;
      setPasswordForm((prev) => ({ ...prev, [name]: value }));
      if (passwordFormError[name]?.errors.length >= 0)
        setPasswordFormError((prev) => ({ ...prev, [name]: { errors: [] } }));
    },
    [passwordFormError],
  );
  const handleSubmitPassword: SubmitEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      try {
        e.preventDefault();
        setSubmitting(true);
        await updatePassword(passwordForm);
        setPasswordForm({ password: '', new_password: '' });
        if (confPassInput.current) {
          confPassInput.current.value = '';
        }
        mySwal({ titleText: 'Berhasil', text: 'Katasandi berhasil diperbarui.', icon: 'success' });
      } catch (error) {
        if (error instanceof APIError) {
          if (error.status === 422) {
            setPasswordFormError(error.data);
          } else {
            mySwal({
              titleText: 'Ups...',
              text: error.message,
              icon: 'error',
            });
          }
        } else if (error instanceof Error) {
          mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else {
          mySwal({
            titleText: 'Ups...',
            text: 'Terjadi kesalahan',
            icon: 'error',
          });
        }
      } finally {
        setSubmitting(false);
      }
    },
    [passwordForm],
  );

  return {
    activeTab,

    tabBarProps: {
      activeTab: activeTab,
      setActiveTab: setActiveTab,
      isLoading: isLoading,
      isSubmitting: isSubmitting,
    },

    profileProps: {
      isLoading,
      isSubmitting,
      role,
      form: profileForm,
      formError: profileFormError,
      handleChange: handleChangeProfile,
      handleSubmit: handleSubmitProfile,
    },

    passwordProps: {
      isSubmitting,
      form: passwordForm,
      formError: passwordFormError,
      handleChange: handleChangePassword,
      handleSubmit: handleSubmitPassword,
      confPassInput,
    },

    dangerZoneProps: {
      isLoading,
      isSubmitting,
    },
  };
};

export default useProfileSettings;
