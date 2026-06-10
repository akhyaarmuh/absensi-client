import { Loader2, Plus } from 'lucide-react';
import Modal from '../../../components/Modal';
import Input from '../../../components/Input';
import useCreateGrade from '../hooks/useCreateGrade';
import Button from '../../../components/Button';

interface CreateModalProps {
  reload: () => Promise<void>;
}

const CreateModal: React.FC<CreateModalProps> = ({ reload }) => {
  const {
    form,
    formRef,
    handleSubmit,
    trigggerSubmit,
    handleChangeForm,
    isSubmitting,
    errorMessage,
    firstInputRef,
    formError,
  } = useCreateGrade(reload);

  return (
    <Modal
      id="create_modal"
      header={header}
      submitButton={
        <Button
          onClick={trigggerSubmit}
          disabled={isSubmitting}
          className="text-white items-center justify-center gap-2 transition-opacity hover:opacity-90 sm:w-auto flex-1 sm:flex-none sm:px-10"
          style={{
            background: isSubmitting
              ? 'rgba(56,189,248,0.3)'
              : 'linear-gradient(135deg,#38bdf8,#6366f1)',
            boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(56,189,248,0.25)',
          }}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? 'Menyimpan...' : 'Simpan'}
        </Button>
      }
      isSubmitting={isSubmitting}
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
          disabled={isSubmitting}
          error={formError.name?.errors[0]}
        />

        {errorMessage && (
          <p className="text-error text-xs text-center col-span-full">{errorMessage}</p>
        )}
      </form>
    </Modal>
  );
};

export default CreateModal;

const header = (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center"
        style={{ background: 'rgba(56,189,248,0.15)' }}
      >
        <Plus size={15} color="#38bdf8" />
      </div>
      <div>
        <h3 className="text-white font-semibold text-sm">Tambah Tingkatan Baru</h3>
        <p className="text-slate-500 text-xs">Isi data tingkatan yang akan ditambahkan</p>
      </div>
    </div>
  </div>
);
