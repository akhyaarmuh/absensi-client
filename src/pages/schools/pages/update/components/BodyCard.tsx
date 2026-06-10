import { useState } from 'react';
import LoadingSkeleton from './LoadingSkeleton';
import Input from '../../../../../components/Input';
import Button from '../../../../../components/Button';

const BodyCard = () => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="px-5 md:px-7 py-6">
      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <form
          // onSubmit={handleSubmit}
          className="space-y-5"
        >
          <Input
            label="Nama Sekolah"
            name="name"
            // value={form.name}
            // onChange={handleChange}
            // error={errors.name}
            placeholder="Contoh: SMA Negeri 1 Samarinda"
          />
          <Input
            label="Alamat Sekolah"
            name="address"
            // value={form.address}
            // onChange={handleChange}
            // error={errors.address}
            placeholder="Jalan, kelurahan, kecamatan, kota, provinsi, kode pos"
            type="textarea"
          />

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-1">
            <Button color="customPrimary" disabled>
              Simpan
              {/* {saving && <Loader2 size={14} className="animate-spin" />}
                  {saving ? 'Menyimpan...' : 'Simpan'} */}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};

export default BodyCard;
