import { myApi, type SearchResponse } from '.';
const resource = '/users';

export type CreateRequest = { name: string; grade_id: string; academic_year: string };
export type CreateResponse = { id: string; name: string };
export const create = (data: CreateRequest) => {
  return myApi<CreateResponse>(`${resource}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type SearchRequest = { name: string; page: string };
export type SearchItemResponse = {
  id: string;
  name: string;
  grade_id: string;
  grade: { id: string; name: string };
  academic_year: string;
};
export const search = (queries: SearchRequest) => {
  return myApi<SearchResponse<SearchItemResponse>>(resource, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    params: queries,
  });
};

export type GetResponse = {
  id: string;
  name: string;
  grade_id: string;
  grade: { id: string; name: string };
  academic_year: string;
  is_active: boolean;
};
export const get = (classroomId: string) => {
  return myApi<GetResponse>(`${resource}/${classroomId}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export type UpdateRequest = {
  name: string;
  grade_id: string;
  academic_year: string;
  is_active: boolean;
};
export const update = (classroomId: string, data: UpdateRequest) => {
  return myApi<{ data: true }>(`${resource}/${classroomId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export const remove = (classroomId: string) => {
  return myApi<{ data: true }>(`${resource}/${classroomId}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
    },
  });
};
