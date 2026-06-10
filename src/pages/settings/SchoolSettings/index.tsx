import { School } from 'lucide-react';
import Breadcrumb from '../../../components/Breadcrumb';
import Header from '../../../components/Header';
import Title from './components/Title';
import Card from './components/Card';
import Body from './components/Body';

export const SchoolSettings = () => {
  return (
    <>
      <Breadcrumb data={['Dashboard', 'Pengaturan', 'Data Sekolah']} />
      <Header icon={School} label="Pengaturan Sekolah" title="Kelola informasi dasar sekolah" />

      <Card>
        <Title />
        <Body />
      </Card>
    </>
  );
};

export default SchoolSettings;
