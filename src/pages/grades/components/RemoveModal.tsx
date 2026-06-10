import { AlertTriangle, Loader2 } from 'lucide-react';
import Modal from '../../../components/Modal';
import type { SearchItemResponse } from '../../../lib/api/GradeApi';
import useRemoveGrade from '../hooks/useRemoveGrade';
import Button from '../../../components/Button';

interface RemoveModalProps {
  data: SearchItemResponse;
  reload: () => Promise<void>;
}

const RemoveModal: React.FC<RemoveModalProps> = ({ data, reload }) => {
  const { handleSubmit, isSubmitting, errorMessage } = useRemoveGrade(data.id, reload);

  return (
    <Modal
      id="remove_modal"
      submitButton={
        <Button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="text-white items-center justify-center gap-2 transition-opacity hover:opacity-90 sm:w-auto flex-1 sm:flex-none sm:px-10"
          style={{
            background: isSubmitting
              ? 'rgba(248,113,113,0.3)'
              : 'linear-gradient(135deg,#f87171,#dc2626)',
            boxShadow: isSubmitting ? 'none' : '0 4px 16px rgba(248,113,113,0.25)',
          }}
        >
          {isSubmitting && <Loader2 size={14} className="animate-spin" />}
          {isSubmitting ? 'Menghapus...' : 'Ya, Hapus'}
        </Button>
      }
      isSubmitting={isSubmitting}
    >
      <div className="flex flex-col items-center text-center gap-3 px-5 pt-5 pb-2">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background: 'rgba(248,113,113,0.1)',
            border: '1px solid rgba(248,113,113,0.2)',
          }}
        >
          <AlertTriangle size={26} color="#f87171" />
        </div>
        <div>
          <h3 className="text-white font-semibold text-base">Hapus Tingkatan?</h3>
          <p className="text-slate-400 text-sm mt-1 leading-relaxed">
            Tingkatan <span className="text-white font-semibold">"{data.name}"</span> akan dihapus
            permanen dan tidak bisa dikembalikan.
          </p>
        </div>
      </div>

      {errorMessage && <p className="text-error text-xs text-center">{errorMessage}</p>}
    </Modal>
  );
};

export default RemoveModal;
