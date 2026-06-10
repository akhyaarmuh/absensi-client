import { generateParams, myApi, type SearchResponse } from '.';
import type { Gender } from '../../types';
import type { StudentStatus } from '../../types/student';
const resource = '/students';

export type CreateRequest = {
  nis: string;
  full_name: string;
  gender: Gender;
  date_of_birth: string;
  grade_id: string;
  phone_number: string;
  address: string;
};
export type CreateResponse = { id: string; full_name: string };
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

export type SearchRequest = {
  nis?: string;
  full_name?: string;
  grade_id?: string;
  status?: StudentStatus;
  page?: number;
};
export type SearchItemResponse = {
  id: string;
  image: string | null;
  full_name: string;
  nis: string;
  classroom: string;
  gender: 'male' | 'female';
  status: StudentStatus;
};
export const search = (queries: SearchRequest = {}) => {
  return myApi<SearchResponse<SearchItemResponse>>(resource, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    params: generateParams(queries),
  });
};

export type GetResponse = {
  id: string;
  nis: string;
  full_name: string;
  gender: Gender;
  date_of_birth: string;
  grade_id: string;
  phone_number: string;
  address: string;
  status: StudentStatus;
  image: string | null;
};
export const get = (studentId: string) => {
  return myApi<GetResponse>(`${resource}/${studentId}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export type UpdateRequest = {
  nis: string;
  full_name: string;
  gender: Gender;
  date_of_birth: string;
  grade_id: string;
  phone_number: string;
  address: string;
};
export const update = (studentId: string, data: UpdateRequest) => {
  return myApi<{ data: true }>(`${resource}/${studentId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export const remove = (studentId: string) => {
  return myApi<{ data: true }>(`${resource}/${studentId}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
    },
  });
};

// images
export const uploadImage = (studentId: string, image: File) => {
  const formData = new FormData();
  formData.append('image', image);

  return myApi<{ data: true }>(`${resource}/${studentId}/images`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  });
};

export const updateImage = (studentId: string, image: File) => {
  const formData = new FormData();
  formData.append('image', image);

  return myApi<{ data: true }>(`${resource}/${studentId}/images`, {
    method: 'PATCH',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  });
};
