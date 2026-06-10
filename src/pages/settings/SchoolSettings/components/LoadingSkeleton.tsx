export const LoadingSkeleton = () => {
  return (
    <div className="space-y-5">
      {/* Info banner skeleton */}
      <div
        className="h-16 w-full rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.03)',
          animation: 'skShimmer 1.6s ease-in-out infinite',
        }}
      />
      <FieldSkeleton />
      <FieldSkeleton />
      {/* Button skeleton */}
      <div className="flex justify-end pt-2">
        <div
          className="h-10 w-36 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.07)',
            animation: 'skShimmer 1.6s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  );
};

export default LoadingSkeleton;

function FieldSkeleton() {
  return (
    <div className="space-y-2">
      <div
        className="h-3 w-28 rounded-md"
        style={{
          background: 'rgba(255,255,255,0.07)',
          animation: 'skShimmer 1.6s ease-in-out infinite',
        }}
      />
      <div
        className="h-11.5 w-full rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.05)',
          animation: 'skShimmer 1.6s ease-in-out infinite',
        }}
      />
    </div>
  );
}
