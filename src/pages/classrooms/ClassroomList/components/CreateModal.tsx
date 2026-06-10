import { Plus } from 'lucide-react';
import { useCreateClassroom } from '../useCreateClassroom';
import Modal from '../../../../components/Modal';
import ReactSelect from '../../../../components/ReactSelect';
import Input from '../../../../components/Input';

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
        <h3 className="text-white font-semibold text-sm">Tambah Kelas Baru</h3>
        <p className="text-slate-500 text-xs">Isi data kelas yang akan ditambahkan</p>
      </div>
    </div>
  </div>
);

const submitButton = (handleClick: React.MouseEventHandler<HTMLButtonElement>) => {
  return (
    <button
      // onClick={handleSubmit}
      className="py-2.5 rounded-xl text-sm font-semibold text-white w-full"
      style={{
        background: 'linear-gradient(135deg,#38bdf8,#6366f1)',
        boxShadow: '0 4px 16px rgba(56,189,248,0.2)',
      }}
      onClick={handleClick}
    >
      Simpan
    </button>
  );
};

const Create = () => {
  const { form, gradeSelected, formRef, handleSubmit, trigggerSubmit } = useCreateClassroom();

  return (
    <Modal id="create_modal" header={header} submitButton={submitButton(trigggerSubmit)}>
      <form className="grid sm:grid-cols-2 gap-4" ref={formRef} onSubmit={handleSubmit}>
        <Input
          label="Nama Kelas"
          placeholder="Contoh: X-A..."
          type="text"
          name="name"
          required
          value={form.name}
        />
        <ReactSelect
          required
          name="grade"
          label="Tingkatan"
          options={[
            { label: 'VII', value: '123' },
            { label: 'VIII', value: '456' },
            { label: 'IX', value: '789' },
          ]}
          value={gradeSelected}
        />
        <Input
          label="Tahun Ajaran"
          placeholder="2026/2027..."
          type="text"
          name="academic_year"
          required
          value={form.academic_year}
        />
      </form>
    </Modal>
  );
};

export default Create;
