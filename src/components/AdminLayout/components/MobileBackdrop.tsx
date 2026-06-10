interface MobileBackdropProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileBackdrop: React.FC<MobileBackdropProps> = ({ setDrawerOpen }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 lg:hidden"
      onClick={() => setDrawerOpen(false)}
    />
  );
};

export default MobileBackdrop;
