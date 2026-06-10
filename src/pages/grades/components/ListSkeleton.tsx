const ListSkeleton = () => {
  return (
    <div className="space-y-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 px-4 py-3.5 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div
            className="w-9 h-9 rounded-xl shrink-0"
            style={{
              background: 'rgba(255,255,255,0.07)',
              animation: 'skShimmer 1.6s ease-in-out infinite',
            }}
          />
          <div className="flex-1 space-y-2">
            <div
              className="h-3 rounded-md"
              style={{
                width: `${[40, 55, 35, 48][i]}%`,
                background: 'rgba(255,255,255,0.07)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
            <div
              className="h-2.5 rounded-md w-24"
              style={{
                background: 'rgba(255,255,255,0.04)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
          </div>
          <div
            className="w-16 h-7 rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.05)',
              animation: 'skShimmer 1.6s ease-in-out infinite',
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default ListSkeleton;
