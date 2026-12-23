// NovaLines: lời thoại soạn sẵn của VaVi theo thời tiết, dịp trong năm và giờ trong ngày (không gọi AI).
const OCCASION = {
  tet: ['Chúc mừng năm mới! 🧧', 'Năm mới, thử một nghề mới nhé! 🌸'],
  'trung-thu': ['Trung thu vui vẻ nhé! 🏮', 'Rước đèn xong mình thử một nghề nha!'],
  'phu-nu': ['Tặng bạn bó hoa này 💐'],
  'nha-giao': ['Hôm nay bạn đã nhắn thầy cô chưa? 💐'],
  'quoc-khanh': ['Chúc bạn kỳ nghỉ lễ thật vui! 🇻🇳'],
  'giang-sinh': ['Giáng sinh an lành nhé! 🎄', 'Quà năm nay: một kỹ năng mới 🎁'],
  'thu-hai': ['Đầu tuần rồi, cà phê rồi bắt đầu nhé ☕'],
  'cuoi-tuan': ['Cuối tuần thảnh thơi, thử một nghề mới xem sao 🎧']
};
const WEATHER = {
  hot: s => [`${s.city.name} đang ${s.t}°C, nhớ uống nước nhé 🥤`, 'Nóng quá! Ngồi chỗ mát rồi làm tiếp nha 😎'],
  mild: s => [`${s.city.name} ${s.t}°C, trời dễ chịu ghê!`],
  cool: s => [`${s.city.name} ${s.t}°C, se lạnh rồi, khoác thêm áo nhé 🍂`],
  cold: s => [`${s.city.name} ${s.t}°C, nhớ mặc ấm nhé 🧣`, 'Lạnh thế này, một cốc trà nóng là hợp nhất ☕'],
  rain: s => [`${s.city.name} đang có mưa, ra ngoài nhớ mang ô ☔`, 'Mưa rồi, ở trong nhà thử một mô phỏng nhé 🌧️']
};

export function contextLines(s, occasion) {
  const lines = [];
  if (s) lines.push(...(WEATHER[s.outfit]?.({ ...s, t: Math.round(s.temp) }) ?? []));
  if (s?.smog) lines.unshift(`Bụi mịn đang cao (AQI ${Math.round(s.aqi)}), ra ngoài nhớ đeo khẩu trang nhé 😷`);
  if (s?.windy) lines.push('Gió to quá, đi đường cẩn thận nhé! 🌬️');
  if (s?.foggy) lines.push('Sương mù dày, đi đường cẩn thận nhé 🌫️');
  if (s?.humid) lines.push('Trời nồm ghê, mình phải tự hong khô đây 💧');
  if (s?.arid) lines.push('Trời hanh khô, nhớ uống nước và dưỡng ẩm nhé 💦');
  if (s?.breezy && s.day) lines.push('Gió nhẹ thế này thả diều là nhất 🪁');
  if (s?.clear && !s.day) lines.push('Trời quang, đêm nay nhiều sao lắm ✨');
  // Xen kẽ: thời tiết trước, rồi tới dịp trong ngày.
  lines.splice(1, 0, ...(OCCASION[occasion] ?? []));
  const hour = new Date().getHours();
  if (hour >= 22 || hour < 5) lines.push('Khuya rồi, nhớ nghỉ sớm nhé 🌙');
  return lines;
}

export const greeting = (s, occasion) => contextLines(s, occasion)[0];
export const changeLine = s => ({ rain: 'Ơ, mưa rồi! Để mình lấy ô ☔', hot: 'Nóng lên rồi, mình thay đồ mát đây 😎', cold: 'Trời trở lạnh, mình quàng khăn dày đây 🧣', cool: 'Se lạnh rồi, mình khoác hoodie nhé 🍂', mild: 'Thời tiết dễ chịu hơn rồi!' })[s.outfit];
