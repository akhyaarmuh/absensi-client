import Header from './components/Header';
import DangerZone from './components/DangerZone';
import ProfileTab from './components/ProfileTab';
import PasswordTab from './components/PasswordTab';
import Card from './components/Card';
import TabBar from './components/TabBar';
import TabContainer from './components/TabContainer';
import useProfileSettings from './useProfileSettings';

export const ProfileSettings = function () {
  const { activeTab, tabBarProps, profileProps, passwordProps, dangerZoneProps } =
    useProfileSettings();

  return (
    <>
      <Header />
      <Card>
        <TabBar {...tabBarProps} />

        <TabContainer>
          {activeTab === 'profile' ? (
            <ProfileTab {...profileProps} />
          ) : (
            <PasswordTab {...passwordProps} />
          )}
        </TabContainer>
      </Card>

      <DangerZone {...dangerZoneProps} />
    </>
  );
};

export default ProfileSettings;
