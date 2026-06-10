import { School } from 'lucide-react';
import Breadcrumb from '../../../../components/Breadcrumb';
import Header from '../../../../components/Header';
import Card from './components/Card';
import HeaderCard from './components/HeaderCard';
import BodyCard from './components/BodyCard';

// ── Main Page ──────────────────────────────────────────────
export function SchoolSettings() {
  return (
    <>
      <Breadcrumb data={['Dashboard', 'Pengaturan', 'Data Sekolah']} />
      <Header icon={School} label="Pengaturan Sekolah" title="Kelola informasi dasar sekolah" />

      <Card>
        <HeaderCard />
        <BodyCard />
      </Card>
    </>
  );
}
export default SchoolSettings;
