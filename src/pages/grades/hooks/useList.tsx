import { useCallback, useEffect, useState } from 'react';
import { type SearchItemResponse, search } from '../../../lib/api/GradeApi';
import { APIError } from '../../../lib/api';
import { mySwal } from '../../../lib/sweetalert2';

const useGrades = () => {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState<SearchItemResponse[]>([]);

  useEffect(() => {
    const laodData = async () => {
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
        setLoading(false);
      }
    };

    laodData();
  }, []);

  const getData = useCallback(async () => {
    const { data } = await search();
    setData(data);
  }, []);

  return {
    listProps: {
      isLoading,
      data,
    },
    getData,
  };
};

export default useGrades;
