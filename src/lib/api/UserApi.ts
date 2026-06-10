import { myApi } from '.';

export type Role = 'admin';

export type RegisterRequest = { full_name: string; email: string; password: string };
export type RegisterResponse = { id: string; email: string };
export const register = (data: RegisterRequest) => {
  return myApi<RegisterResponse>('/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type LoginRequest = { email: string; password: string };
export type LoginResponse = {
  email: string;
  full_name: string;
  school_name: string;
  role: Role;
  token: string;
};
export const login = (data: LoginRequest) => {
  return myApi<LoginResponse>('/users/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type UpdateProfileRequest = { full_name: string };
export const updateProfile = (data: UpdateProfileRequest) => {
  return myApi<{ data: true }>('/users/current', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type UpdatePasswordRequest = { password: string; new_password: string };
export const updatePassword = (data: UpdatePasswordRequest) => {
  return myApi<{ date: true }>('/users/current', {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(data),
  });
};

export type GetCurrentResponse = {
  email: string;
  full_name: string;
  school_name: string;
  role: Role;
};
export const getCurrent = () => {
  return myApi<GetCurrentResponse>('/users/current', {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
};

export const logout = () => {
  return myApi<{ data: true }>('/users/current', {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
    },
  });
};
