interface TabContainerProps {
  children: React.ReactNode;
}

const TabContainer: React.FC<TabContainerProps> = ({ children }) => {
  return <div className="p-5 md:p-7">{children}</div>;
};

export default TabContainer;
