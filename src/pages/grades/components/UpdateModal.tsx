import { Loader2, Pencil } from 'lucide-react';
import Modal from '../../../components/Modal';
import Input from '../../../components/Input';
import useUpdateGrade from '../hooks/useUpdateGrade';
import type { SearchItemResponse } from '../../../lib/api/GradeApi';
import Button from '../../../components/Button';

interface UpdateModalProps {
  data: SearchItemResponse;
  reload: () => Promise<void>;
}

const UpdateModal: React.FC<UpdateModalProps> = ({ data, reload }) => {
  const {
    form,
    formRef,
    handleSubmit,
    trigggerSubmit,
    handleChangeForm,
    isSubmitting,
    errorMessage,
    firstInputRef,
    isLoading,
    formError,
  } = useUpdateGrade(data.id, reload);

  return (
    <Modal
      id="update_modal"
      header={header(data.name)}
      submitButton={
        <Button
          onClick={trigggerSubmit}
          disabled={isSubmitting || isLoading}
          className="text-white items-center justify-center gap-2 transition-opacity hover:opacity-90 sm:w-auto flex-1 sm:flex-none sm:px-10"
          style={{
            background: isSubmitting
              ? 'rgba(56,189,248,0.3)'
              : 'linear-gradient(135deg,#a78bfa,#6366f1)',
            boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(56,189,248,0.25)',
          }}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? 'Mengubah...' : 'Ubah'}
        </Button>
      }
      isSubmitting={isSubmitting || isLoading}
    >
      <form className="grid sm:grid-cols-1 gap-4" ref={formRef} onSubmit={handleSubmit}>
        <Input
          ref={firstInputRef}
          label="Nama Tingkatan"
          placeholder="Contoh: VII..."
          type="text"
          name="name"
          required
          value={form.name}
          onChange={handleChangeForm}
          disabled={isSubmitting || isLoading}
          error={formError.name?.errors[0]}
        />

        {errorMessage && <p className="text-error text-xs text-center">{errorMessage}</p>}
      </form>
    </Modal>
  );
};

export default UpdateModal;

const header = (name: string) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(167,139,250,0.15)' }}
        >
          <Pencil size={15} color="#a78bfa" />
        </div>
        <div>
          <h3 className="text-white font-semibold text-sm">Ubah Tingkatan</h3>
          <p className="text-slate-500 text-xs">Mengubah tingkatan "{name}"</p>
        </div>
      </div>
    </div>
  );
};
