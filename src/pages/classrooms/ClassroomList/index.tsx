import { BookOpen } from 'lucide-react';
import Create from './components/CreateModal';
import Header from '../../../components/Header';
import Breadcrumb from '../../../components/Breadcrumb';

export const ClassroomList = () => {
  return (
    <>
      <Breadcrumb data={['Dashboard', 'Manajemen Kelas']} />
      <Header icon={BookOpen} label="Manajemen Kelas" title="Kelola data kelas dan wali kelas" />
      <Create />
    </>
  );
};

export default ClassroomList;
