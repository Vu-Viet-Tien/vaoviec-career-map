// Danh sách thành phố dùng chung cho trình duyệt (ô chọn thành phố) và api/weather.js.
// Thành phố đầu tiên là mặc định khi không đoán được vị trí.
export const CITIES = [
  { id: 'ha-noi', name: 'Hà Nội', lat: 21.03, lon: 105.85 },
  { id: 'hai-phong', name: 'Hải Phòng', lat: 20.86, lon: 106.68 },
  { id: 'ha-long', name: 'Hạ Long', lat: 20.95, lon: 107.08 },
  { id: 'thai-nguyen', name: 'Thái Nguyên', lat: 21.59, lon: 105.85 },
  { id: 'sa-pa', name: 'Sa Pa', lat: 22.34, lon: 103.84 },
  { id: 'nam-dinh', name: 'Nam Định', lat: 20.42, lon: 106.17 },
  { id: 'thanh-hoa', name: 'Thanh Hoá', lat: 19.81, lon: 105.78 },
  { id: 'vinh', name: 'Vinh', lat: 18.68, lon: 105.68 },
  { id: 'hue', name: 'Huế', lat: 16.46, lon: 107.59 },
  { id: 'da-nang', name: 'Đà Nẵng', lat: 16.05, lon: 108.2 },
  { id: 'quy-nhon', name: 'Quy Nhơn', lat: 13.78, lon: 109.22 },
  { id: 'nha-trang', name: 'Nha Trang', lat: 12.24, lon: 109.19 },
  { id: 'da-lat', name: 'Đà Lạt', lat: 11.94, lon: 108.44 },
  { id: 'buon-ma-thuot', name: 'Buôn Ma Thuột', lat: 12.67, lon: 108.04 },
  { id: 'tp-hcm', name: 'TP. Hồ Chí Minh', lat: 10.78, lon: 106.7 },
  { id: 'can-tho', name: 'Cần Thơ', lat: 10.03, lon: 105.78 }
];

// Thành phố gần nhất trong danh sách; null nếu xa hơn maxKm (vd. người dùng ở nước ngoài).
export function nearestCity(lat, lon, maxKm = 150) {
  let best = null, min = maxKm;
  for (const c of CITIES) {
    const km = Math.hypot((c.lat - lat) * 111, (c.lon - lon) * 111 * Math.cos(lat * Math.PI / 180));
    if (km < min) { min = km; best = c; }
  }
  return best;
}
