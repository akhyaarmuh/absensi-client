import { myApi } from '.';
const resource = '/schools';

export type GetResponse = {
  id: string;
  name: string;
  address: string;
};
export const get = (schoolId: string) => {
  return myApi<GetResponse>(`${resource}/${schoolId}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export type UpdateRequest = {
  name: string;
  address: string;
};
export const update = (schoolId: string, data: UpdateRequest) => {
  return myApi<{ data: true }>(`${resource}/${schoolId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};
