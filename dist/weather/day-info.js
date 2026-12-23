// Đặc điểm của ngày: dịp lễ, đầu tuần, cuối tuần. Nhận chuỗi 'YYYY-MM-DD'.
// Ngày âm lịch ghi sẵn theo lịch Việt Nam tới 2031; cần bổ sung trước khi hết bảng.
const TET = ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-02', '2031-01-23'];
const MID_AUTUMN = ['2027-09-15', '2028-10-03', '2029-09-22', '2030-09-12', '2031-10-01'];
const days = (a, b) => Math.round((Date.parse(a) - Date.parse(b)) / 864e5);
const within = (list, date, before, after) => list.some(d => { const n = days(date, d); return n >= -before && n <= after; });

export function dayInfo(date) {
  const md = date.slice(5);
  const weekday = new Date(date + 'T00:00:00Z').getUTCDay();
  if (within(TET, date, 3, 4)) return 'tet';
  if (within(MID_AUTUMN, date, 2, 0)) return 'trung-thu';
  if (md === '03-08' || md === '10-20') return 'phu-nu';
  if (md === '04-30' || md === '05-01' || md === '09-01' || md === '09-02') return 'quoc-khanh';
  if (md === '11-20') return 'nha-giao';
  if (md >= '12-20' && md <= '12-25') return 'giang-sinh';
  if (weekday === 1) return 'thu-hai';
  if (weekday === 0 || weekday === 6) return 'cuoi-tuan';
  return '';
}
