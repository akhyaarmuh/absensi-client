import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from 'recharts';

const attendanceData = [
  { day: 'Sen', hadir: 118, absen: 6 },
  { day: 'Sel', hadir: 122, absen: 2 },
  { day: 'Rab', hadir: 115, absen: 9 },
  { day: 'Kam', hadir: 120, absen: 4 },
  { day: 'Jum', hadir: 110, absen: 14 },
];

const nilaiData = [
  { bulan: 'Jan', rata: 76 },
  { bulan: 'Feb', rata: 79 },
  { bulan: 'Mar', rata: 74 },
  { bulan: 'Apr', rata: 82 },
  { bulan: 'Mei', rata: 85 },
  { bulan: 'Jun', rata: 80 },
];

const recentStudents = [
  { id: '24001', name: 'Aisyah Ramadhani', kelas: 'X-A', status: 'Aktif', nilai: 88 },
  { id: '24002', name: 'Budi Santoso', kelas: 'XI-B', status: 'Aktif', nilai: 75 },
  { id: '24003', name: 'Citra Dewi', kelas: 'XII-A', status: 'Cuti', nilai: 91 },
  { id: '24004', name: 'Dimas Pratama', kelas: 'X-C', status: 'Aktif', nilai: 67 },
  { id: '24005', name: 'Eka Putri', kelas: 'XI-A', status: 'Aktif', nilai: 82 },
];

const recentActivities = [
  { icon: '👤', text: 'Siswa baru didaftarkan', sub: 'Fajar Nugroho — XII-B', time: '2 mnt lalu' },
  {
    icon: '📋',
    text: 'Jadwal ujian diperbarui',
    sub: 'Semester Genap 2024/2025',
    time: '1 jam lalu',
  },
  {
    icon: '📢',
    text: 'Pengumuman diterbitkan',
    sub: 'Libur Nasional 17 Agustus',
    time: '3 jam lalu',
  },
  { icon: '✅', text: 'Absensi dikonfirmasi', sub: 'Kelas X-A — Senin', time: '5 jam lalu' },
];

const stats = [
  {
    label: 'Total Siswa',
    value: '1.248',
    change: '+12 bulan ini',
    up: true,
    color: 'from-sky-500 to-blue-600',
    icon: '👨‍🎓',
  },
  {
    label: 'Total Guru',
    value: '84',
    change: '+2 bulan ini',
    up: true,
    color: 'from-violet-500 to-purple-600',
    icon: '👩‍🏫',
  },
  {
    label: 'Tingkat Kehadiran',
    value: '95,2%',
    change: '-1.3% dari kemarin',
    up: false,
    color: 'from-emerald-500 to-teal-600',
    icon: '✅',
  },
  {
    label: 'Rata-rata Nilai',
    value: '81,4',
    change: '+3.2 dari bulan lalu',
    up: true,
    color: 'from-amber-500 to-orange-500',
    icon: '📊',
  },
];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(15,23,42,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: 12,
        color: '#cbd5e1',
      }}
    >
      <p className="font-semibold text-white mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
}

export const Dashboard = () => {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl p-4 md:p-5"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center text-lg bg-gradient-to-br ${s.color}`}
                style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}
              >
                {s.icon}
              </div>
              <span
                className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                style={{
                  background: s.up ? 'rgba(52,211,153,0.15)' : 'rgba(248,113,113,0.15)',
                  color: s.up ? '#34d399' : '#f87171',
                }}
              >
                {s.up ? '▲' : '▼'}
              </span>
            </div>
            <p className="text-xl md:text-2xl font-bold text-white mb-0.5">{s.value}</p>
            <p className="text-slate-400 text-xs font-medium">{s.label}</p>
            <p className="text-slate-600 text-xs mt-0.5 hidden sm:block">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Charts: stacked mobile → 2 col desktop */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div
          className="rounded-2xl p-4 md:p-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white font-semibold text-sm">Kehadiran Mingguan</p>
              <p className="text-slate-500 text-xs">Sen – Jum, minggu ini</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-400 inline-block" />
                Hadir
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />
                Absen
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={attendanceData} barCategoryGap="35%">
              <XAxis
                dataKey="day"
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="hadir" fill="#38bdf8" radius={[6, 6, 0, 0]} name="Hadir" />
              <Bar dataKey="absen" fill="#f87171" radius={[6, 6, 0, 0]} name="Absen" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-2xl p-4 md:p-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="mb-4">
            <p className="text-white font-semibold text-sm">Tren Rata-rata Nilai</p>
            <p className="text-slate-500 text-xs">Jan – Jun 2025</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={nilaiData}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="bulan"
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[60, 100]}
                tick={{ fill: '#475569', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<ChartTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)' }} />
              <Line
                type="monotone"
                dataKey="rata"
                stroke="#a78bfa"
                strokeWidth={2.5}
                dot={{ fill: '#a78bfa', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#a78bfa' }}
                name="Rata-rata"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table + Activity: stacked mobile → 2 col desktop */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Table */}
        <div
          className="xl:col-span-3 rounded-2xl p-4 md:p-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white font-semibold text-sm">Data Siswa Terbaru</p>
              <p className="text-slate-500 text-xs">5 pendaftaran terakhir</p>
            </div>
            <button
              className="text-xs text-sky-400 hover:text-sky-300 transition-colors font-medium"
              onClick={() => setActiveNav('siswa')}
            >
              Lihat semua →
            </button>
          </div>
          {/* overflow-x-auto agar tabel bisa di-scroll horizontal di mobile */}
          <div className="overflow-x-auto -mx-1 px-1">
            <table className="w-full text-sm min-w-[400px]">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  {['NIS', 'Nama', 'Kelas', 'Status', 'Nilai'].map((h) => (
                    <th key={h} className="text-left pb-3 text-xs text-slate-500 font-medium pr-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td className="py-3 pr-3 text-slate-500 text-xs font-mono">{s.id}</td>
                    <td className="py-3 pr-3 text-white text-xs font-medium whitespace-nowrap">
                      {s.name}
                    </td>
                    <td className="py-3 pr-3 text-slate-400 text-xs">{s.kelas}</td>
                    <td className="py-3 pr-3">
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap"
                        style={{
                          background:
                            s.status === 'Aktif'
                              ? 'rgba(52,211,153,0.12)'
                              : 'rgba(251,191,36,0.12)',
                          color: s.status === 'Aktif' ? '#34d399' : '#fbbf24',
                        }}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        className="text-xs font-bold"
                        style={{
                          color: s.nilai >= 85 ? '#34d399' : s.nilai >= 70 ? '#38bdf8' : '#f87171',
                        }}
                      >
                        {s.nilai}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity */}
        <div
          className="xl:col-span-2 rounded-2xl p-4 md:p-5"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <p className="text-white font-semibold text-sm mb-1">Aktivitas Terbaru</p>
          <p className="text-slate-500 text-xs mb-4">Log kejadian hari ini</p>
          <div className="space-y-4">
            {recentActivities.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-base"
                  style={{ background: 'rgba(255,255,255,0.06)' }}
                >
                  {a.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium leading-tight">{a.text}</p>
                  <p className="text-slate-500 text-xs truncate">{a.sub}</p>
                </div>
                <span className="shrink-0 text-slate-600 text-xs whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-slate-500 text-xs mb-3 font-medium">Aksi Cepat</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Tambah Siswa', color: '#38bdf8' },
                { label: 'Buat Jadwal', color: '#a78bfa' },
                { label: 'Cetak Rapor', color: '#34d399' },
                { label: 'Kirim Notif', color: '#fbbf24' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  className="text-xs py-2 px-3 rounded-lg font-medium transition-all hover:opacity-80"
                  style={{
                    background: `${btn.color}18`,
                    color: btn.color,
                    border: `1px solid ${btn.color}30`,
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
