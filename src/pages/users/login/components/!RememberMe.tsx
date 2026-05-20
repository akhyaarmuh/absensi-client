const RememberMe = () => {
  return (
    <div className="flex items-center gap-2 pt-1">
      <input
        type="checkbox"
        id="rememberMe"
        className="checkbox checkbox-sm"
        // checked={rememberMe}
        // onChange={(e) => setRememberMe(e.target.checked)}
        style={{ borderColor: 'rgba(255,255,255,0.2)' }}
      />
      <label htmlFor="rememberMe" className="text-slate-400 text-xs cursor-pointer select-none">
        Ingat saya di perangkat ini
      </label>
    </div>
  );
};

export default RememberMe;
