const ListSkeleton = () => {
  return (
    <div className="divide-y w-full">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex h-18.25 items-center gap-3 px-4 py-3.5"
          style={{
            background: 'rgba(255,255,255,0.03)',
            borderColor: 'rgba(255,255,255,0.06)',
          }}
        >
          <div
            className="w-10 h-10 rounded-2xl shrink-0"
            style={{
              background: 'rgba(255,255,255,0.08)',
              animation: 'skShimmer 1.6s ease-in-out infinite',
            }}
          />
          <div className="flex-1 space-y-2">
            <div
              className="h-3 rounded-md"
              style={{
                width: `${[45, 60, 38, 52, 42][i]}%`,
                background: 'rgba(255,255,255,0.07)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
            <div
              className="h-2.5 rounded-md w-28"
              style={{
                background: 'rgba(255,255,255,0.04)',
                animation: 'skShimmer 1.6s ease-in-out infinite',
              }}
            />
          </div>
          <div
            className="w-14 h-6 rounded-full hidden sm:block"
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
