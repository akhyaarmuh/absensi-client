import { User, Lock, type LucideIcon } from 'lucide-react';
import { type TabId } from '../useProfileSettings';

interface Tab {
  id: TabId;
  label: string;
  Icon: LucideIcon;
}
const tabs: Tab[] = [
  { id: 'profile', label: 'Profil', Icon: User },
  { id: 'password', label: 'Katasandi', Icon: Lock },
];

interface TabBarProps {
  activeTab: TabId;
  setActiveTab: React.Dispatch<React.SetStateAction<TabId>>;
  isLoading: boolean;
  isSubmitting: boolean;
}

const TabBar: React.FC<TabBarProps> = ({ activeTab, setActiveTab, isLoading, isSubmitting }) => {
  return (
    <div className="flex border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
      {tabs.map((tab) => (
        <button
          disabled={isLoading || isSubmitting}
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-sm font-medium transition-all"
          style={{
            color: activeTab === tab.id ? '#38bdf8' : '#475569',
            borderBottom: activeTab === tab.id ? '2px solid #38bdf8' : '2px solid transparent',
            background: activeTab === tab.id ? 'rgba(56,189,248,0.05)' : 'transparent',
          }}
        >
          <tab.Icon size={16} />
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabBar;
