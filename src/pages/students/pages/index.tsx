import { useState } from 'react';
import Breadcrumb from '../../../components/Breadcrumb';
import type { SearchItemResponse } from '../../../lib/api/StudentApi';
import CreateModal from '../components/CreateModal';
import Header from '../components/Header';
import List from '../components/List';
import Pagination from '../components/Pagination';
import Queries from '../components/Queries';
import UpdateModal from '../components/UpdateModal';
import useList from '../hooks/useList';
import RemoveModal from '../components/RemoveModal';

export const StudentList = () => {
  const [selected, setSelected] = useState<SearchItemResponse | null>(null);

  const { queriesProps, listProps, paginationProps, getData, grades } = useList();

  return (
    <>
      <Breadcrumb data={['Dashboard', 'Data Siswa']} />

      <Header />

      <Queries {...queriesProps} />

      <List {...listProps} setSelected={setSelected} />

      <Pagination {...paginationProps} />

      <CreateModal reload={getData} gradeOptions={grades} />

      <UpdateModal reload={getData} gradeOptions={grades} data={selected} />

      <RemoveModal data={selected} reload={getData} />
    </>
  );
};

export default StudentList;
