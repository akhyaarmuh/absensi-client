import { useCallback, useEffect, useState } from 'react';
import type { SearchItemResponse, SearchRequest } from '../../../lib/api/StudentApi';
import { search as searchGrades } from '../../../lib/api/GradeApi';
import { search } from '../../../lib/api/StudentApi';
import { APIError } from '../../../lib/api';
import { mySwal } from '../../../lib/sweetalert2';
import type { SelectOptions } from '../../../types';

const useList = () => {
  const [isLoading, setLoading] = useState(true);
  const [queries, setQueries] = useState<SearchRequest>({
    nis: '',
    full_name: '',
    grade_id: undefined,
    status: 'active',
    page: 1,
  });
  const [paging, setPaging] = useState({ page: 1, total_page: 0, total_item: 0 });
  const [grades, setGrades] = useState<SelectOptions>([]);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [data, setData] = useState<SearchItemResponse[]>([]);

  useEffect(() => {
    const loadGrades = async () => {
      const { data } = await searchGrades();
      const options = data.map((v) => ({ value: v.id, label: v.name }));
      setGrades(options);
    };

    loadGrades();
  }, []);

  useEffect(() => {
    const load = async () => {
      try {
        await getData();
      } catch (error) {
        if (error instanceof APIError) {
          await mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else if (error instanceof Error) {
          await mySwal({
            titleText: 'Ups...',
            text: error.message,
            icon: 'error',
          });
        } else {
          await mySwal({
            titleText: 'Ups...',
            text: 'Terjadi kesalahan',
            icon: 'error',
          });
        }
      } finally {
        if (isLoading) setLoading(false);
      }
    };

    load();
  }, [queries]);

  const getData = useCallback(async () => {
    const { data } = await search(queries);
    setData(data.data);
    setPaging(data.paging);
  }, [queries]);

  const changeQueries = useCallback((search: SearchRequest) => {
    setQueries((prev) => ({ ...prev, ...search }));
  }, []);

  return {
    queriesProps: { queries, changeQueries, grades, isShowFilter, setIsShowFilter },
    listProps: { data, isLoading },
    paginationProps: { changeQueries, paging },
    getData,
    grades,
  };
};

export default useList;
