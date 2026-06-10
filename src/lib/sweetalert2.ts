import Swal, { type SweetAlertOptions } from 'sweetalert2';

export const mySwal = async (option: SweetAlertOptions) => {
  return Swal.fire({ theme: 'dark', ...option });
};
