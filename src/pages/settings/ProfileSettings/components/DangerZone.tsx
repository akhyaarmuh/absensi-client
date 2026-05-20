interface DangerZoneProps {
  isLoading: boolean;
  isSubmitting: boolean;
}

const DangerZone: React.FC<DangerZoneProps> = ({ isLoading, isSubmitting }) => {
  return (
    <div
      className="rounded-2xl p-5"
      style={{ background: 'rgba(248,113,113,0.05)', border: '1px solid rgba(248,113,113,0.15)' }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold" style={{ color: '#f87171' }}>
            Hapus Akun
          </p>
          <p className="text-slate-500 text-xs mt-0.5">
            Tindakan ini permanen dan tidak dapat dibatalkan.
          </p>
        </div>
        <button
          disabled={isLoading || isSubmitting}
          className="w-full sm:w-auto px-5 py-2 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80 shrink-0"
          style={{
            background: 'rgba(248,113,113,0.12)',
            color: '#f87171',
            border: '1px solid rgba(248,113,113,0.25)',
          }}
        >
          Hapus Akun
        </button>
      </div>
    </div>
  );
};

export default DangerZone;
