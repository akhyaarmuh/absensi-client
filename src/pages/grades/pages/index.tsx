import { useState } from 'react';
import Breadcrumb from '../../../components/Breadcrumb';
import CreateModal from '../components/CreateModal';
import Header from '../components/Header';
import List from '../components/List';
import UpdateModal from '../components/UpdateModal';
import type { SearchItemResponse } from '../../../lib/api/GradeApi';
import RemoveModal from '../components/RemoveModal';
import useList from '../hooks/useList';

export const GradeList = () => {
  const [selected, setSelected] = useState<SearchItemResponse>({ id: '', name: '' });
  const { getData, listProps } = useList();

  return (
    <>
      <Breadcrumb data={['Dashboard', 'Tingkatan']} />

      <Header />

      <List setSelected={setSelected} {...listProps} />

      <CreateModal reload={getData} />
      <UpdateModal data={selected} reload={getData} />
      <RemoveModal data={selected} reload={getData} />
    </>
  );
};

export default GradeList;
