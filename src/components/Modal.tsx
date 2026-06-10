import Button from './Button';

interface ModalProps {
  id: string;
  header?: React.ReactNode;
  children: React.ReactNode;
  submitButton?: React.ReactNode;
  isSubmitting?: boolean;
}

const Modal: React.FC<ModalProps> = ({ id, header, children, submitButton, isSubmitting }) => {
  return (
    <dialog id={id} className="modal modal-bottom sm:modal-middle">
      <div
        className="modal-box sm:w-11/12 max-w-5xl space-y-4"
        style={{
          background: 'linear-gradient(160deg, #0f172a 0%, #111827 100%)',
        }}
      >
        {/* modal header */}
        {header && (
          <div className="border-b pb-4" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            {header}
          </div>
        )}

        {/* modal content */}
        {children}

        {/* modal action */}
        <div className="modal-action mt-0">
          <form method="dialog" className="flex gap-3 justify-end flex-1 sm:flex-none">
            <Button
              className="font-medium sm:px-10"
              modifier="block"
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: '#94a3b8',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              Batal
            </Button>
          </form>
          {submitButton}
        </div>
      </div>
    </dialog>
  );
};

export default Modal;
