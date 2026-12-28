// Tủ đồ của VaVi: mỗi nghề một bộ. Vẽ theo đúng hệ toạ độ của svg.nova-svg (viewBox 0 0 200 222).
// vaviOutfit(roleId) trả về các mảnh SVG để gắn vào đúng khớp: torso, armL, armR, foreL, foreR, neck, head, hand.
(function (root) {
  const T = "M62 141C62 126 79 121 100 121S138 126 138 141L137 172C136 187 120 193 100 193S64 187 63 172Z";
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const l = (d, s, w = 2) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const r = (x, y, w, h, f, q = 2, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${s ? ` stroke="${s}" stroke-width="1.6"` : ""}/>`;
  const c = (x, y, q, f, s, w = 1.6) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}"` : ""}/>`;
  const t = (x, y, s, f, z = 10) => `<text x="${x}" y="${y}" fill="${f}" font-size="${z}" font-weight="800" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif">${s}</text>`;
  const N = "#0b1f4d", W = "#fff", G = "#cbd8ea", B = "#1b4fc4", GO = "#f2b632", RD = "#e0473e", GR = "#16966b", OR = "#ee7a2a", PU = "#7a5be0";

  // ---------- Áo ----------
  const shade = p(T, "url(#nova-m-shade)");
  const body = (k) => p(T, k);
  const collar = (k) => p("M86 121L100 135L91 144L80 126Z", k) + p("M114 121L100 135L109 144L120 126Z", k);
  const tie = (k) => p("M95 130H105L103 137L107 162L100 169L93 162L97 137Z", k);
  const V = (k) => p("M85 121L100 160L115 121Z", k);
  const lapel = (k) => p("M85 121L74 133L82 141L78 146L100 168V160Z", k) + p("M115 121L126 133L118 141L122 146L100 168V160Z", k);
  const btn = (k, ys) => ys.map((y) => c(100, y, 1.8, k)).join("");
  const TOP = {
    suit: (k, d, k2) => ({ o: body(k) + V(W) + (k2 ? tie(k2) : "") + lapel(d) + btn(d, [176, 184]) + shade, s: k, u: W }),
    blazer: (k, d, k2) => ({ o: body(k) + V(k2 || W) + lapel(d) + c(100, 176, 2.4, GO) + shade, s: k, u: d }),
    shirt: (k, d, k2) => ({ o: body(k) + l("M100 136V190", d, 1.6) + btn(d, [150, 162, 174]) + collar(d === W ? G : W) + (k2 ? tie(k2) : "") + r(110, 148, 14, 13, "none", 2, d) + shade, s: k, u: d }),
    polo: (k, d) => ({ o: body(k) + p("M94 128H106V152H94Z", d) + btn(W, [140, 147]) + collar(d) + shade, s: k, u: d, short: 1 }),
    tee: (k, d, k2) => ({ o: body(k) + l("M84 123Q100 138 116 123", d, 4) + (k2 || "") + shade, s: k, u: d, short: 1 }),
    hoodie: (k, d, k2) => ({ o: body(k) + p("M77 165H123L129 182C118 189 82 189 71 182Z", d) + (k2 || "") + shade, s: k, u: d, hood: d }),
    knit: (k, d) => ({ o: body(k) + l("M72 146H128M70 158H130M69 170H131", d, 2.4) + shade, s: k, u: d, turtle: d }),
    cardigan: (k, d, k2) => ({ o: body(k) + V(k2 || W) + l("M85 121L100 160L115 121M100 160V192", d, 4) + btn(W, [168, 177, 186]) + shade, s: k, u: d }),
    gile: (k, d, k2) => ({ o: body(k) + V(W) + (k2 ? tie(k2) : "") + l("M85 121L100 160L115 121M100 160V192", d, 2.4) + btn(d, [168, 177]) + r(74, 164, 14, 4, d, 1) + r(112, 164, 14, 4, d, 1) + shade, s: W, u: G }),
    apron: (k, d, k2) => ({ o: body(k2 || W) + p("M80 126L84 142H116L120 126L115 124L112 140H88L85 124Z", d) + p("M82 140H118Q134 146 135 160L134 184Q100 198 66 184L65 160Q66 146 82 140Z", k) + p("M82 164H118V174Q100 184 82 174Z", d) + shade, s: k2 || W, u: d }),
    hivis: (k, d, k2) => ({ o: body(k) + p("M88 121L100 150L112 121Z", k2 || N) + l("M100 150V192", N, 2) + p("M64 156H136V165H64Z", "#eef3f7") + p("M64 174H136V183H64Z", "#eef3f7") + p("M76 124L84 121V156H76ZM124 124L116 121V156H124Z", "#eef3f7") + shade, s: k2 || N, u: d }),
    coat: (k, d, k2) => ({ o: body(k) + p("M86 121L94 192H106L114 121Z", k2 || "#8fb4e6") + l("M86 121L94 192M114 121L106 192", d, 2) + r(70, 166, 17, 14, "none", 2, d) + r(113, 166, 17, 14, "none", 2, d) + r(73, 145, 12, 3, d, 1) + shade, s: k, u: d }),
    overall: (k, d, k2) => ({ o: body(k2 || W) + p("M80 140H120V160H137L136 174C134 188 118 193 100 193S66 188 64 174L63 160H80Z", k) + l("M82 141L76 125M118 141L124 125", k, 6) + c(83, 143, 2.6, GO) + c(117, 143, 2.6, GO) + r(90, 148, 20, 13, d, 2) + shade, s: k2 || W, u: d }),
    jacket: (k, d, k2) => ({ o: body(k) + p("M90 121L97 192H103L110 121Z", k2 || W) + l("M90 121L97 192M110 121L103 192", d, 2.6) + collar(d) + r(71, 148, 16, 12, d, 2) + r(113, 148, 16, 12, d, 2) + shade, s: k, u: d }),
    blouse: (k, d, k2) => ({ o: body(k) + p("M100 132L82 122Q76 134 84 144ZM100 132L118 122Q124 134 116 144Z", k2 || d) + p("M97 134H103L110 162L102 158L98 164L91 160Z", k2 || d) + c(100, 134, 5, d) + shade, s: k, u: d }),
    varsity: (k, d, k2) => ({ o: body(k) + l(k2 ? "M100 170V192" : "M100 128V192", W, 2) + btn(W, k2 ? [176, 185] : [146, 158, 170, 182]) + l("M82 123Q100 142 118 123", d, 6) + (k2 || "") + shade, s: d, u: k })
  };

  // ---------- Cổ ----------
  const NECK = {
    the: (k) => l("M80 126L99 154M120 126L101 154", k, 3) + r(90, 153, 20, 25, W, 3, "#9fb2cc") + c(100, 162, 4, k) + r(94, 170, 12, 2.6, G, 1),
    tainghe: (k) => l("M70 130Q100 156 130 130", N, 5) + r(62, 124, 14, 22, k, 6) + r(124, 124, 14, 22, k, 6),
    thuoc: () => l("M74 125Q80 150 82 178M126 125Q120 150 118 178", GO, 6) + l("M79 146H84M80 156H85M81 166H86M121 146H116M120 156H115M119 166H114", N, 1.4),
    khan: (k) => p("M66 130C72 119 128 119 134 130C126 141 74 141 66 130Z", k) + p("M110 134L126 132L122 164L110 160Z", k) + l("M112 156L122 159", W, 2),
    coi: (k) => l("M80 126L98 156M120 126L102 156", k, 2.6) + c(101, 161, 6, GO) + r(101, 155, 13, 6, GO, 2),
    no: (k) => p("M100 130L84 122V139ZM100 130L116 122V139Z", k) + c(100, 130.5, 4, k)
  };

  // ---------- Mũ, kính ----------
  const cans = (k) => c(41, 80, 14, k) + c(159, 80, 14, k) + c(41, 80, 7, W) + c(159, 80, 7, W);
  const HEAD = {
    baoho: (k, d) => p("M48 45C48 12 72 -4 100 -4S152 12 152 45Z", k) + p("M92 -4H108L110 38H90Z", d) + l("M72 6Q64 20 63 36M128 6Q136 20 137 36", d, 3) + p("M36 45Q100 26 164 45L162 52Q100 36 38 52Z", d),
    luoitrai: (k, d) => p("M54 42C54 12 75 2 100 2S146 12 146 42Z", k) + l("M100 2V34M76 8Q70 22 70 38M124 8Q130 22 130 38", d, 1.8) + c(100, 2, 3.4, d) + p("M54 40Q100 24 146 40Q160 52 142 51Q100 36 58 51Q40 52 54 40Z", d),
    noi: (k, d) => `<g transform="rotate(-9 100 24)">` + p("M40 34C32 8 66 -8 104 -6S170 10 160 32Q130 42 100 40T40 34Z", k) + l("M52 36Q100 46 150 36", d, 6) + l("M104 -6Q106 -12 111 -14", d, 4) + "</g>",
    trumtoc: () => p("M46 48C42 10 70 -6 100 -6S158 10 154 48Q100 30 46 48Z", "#d5ecfb") + l("M60 12Q80 26 76 38M140 12Q120 26 124 38M100 -4V34M54 28Q100 8 146 28", "#a9d3ee", 1.8) + l("M46 48Q100 30 154 48", "#7fbbe2", 5),
    luoichai: (k) => l("M44 48Q100 28 156 48", N, 7) + `<path d="M46 47Q100 24 154 47Q150 62 134 60Q100 44 66 60Q50 62 46 47Z" fill="${k}" opacity=".82"/>`,
    tongdai: (k) => l("M42 74C34 8 166 8 158 74", N, 7) + cans(k) + l("M44 94Q50 118 76 114", N, 4) + c(80, 113, 5, k),
    chuptai: (k, d) => l("M42 74C34 6 166 6 158 74", d, 9) + cans(k),
    thamtu: (k, d) => p("M50 42C50 8 74 -6 100 -6S150 8 150 42Z", k) + l("M72 0Q64 20 64 40M100 -6V36M128 0Q136 20 136 40M56 18H144", d, 2.4) + p("M34 46Q56 28 100 28T166 46Q140 52 124 42Q100 34 76 42Q60 52 34 46Z", d) + p("M96 -12H104V-4H96Z", d),
    phot: (k, d, k2) => p("M58 34C56 0 74 -10 88 -4Q100 2 112 -4C126 -10 144 0 142 34Z", k) + p("M57 24Q100 34 143 24L143 34Q100 44 57 34Z", d) + p("M30 40Q100 18 170 40Q140 56 100 48T30 40Z", k) + (k2 || ""),
    len: (k, d) => p("M50 44C48 8 74 -4 100 -4S152 8 150 44Z", k) + l("M74 2V34M100 -4V32M126 2V34", d, 2.4) + `<path d="M48 44Q100 26 152 44" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/>` + c(100, -8, 9, W),
    taibeo: (k, d) => p("M60 32C60 4 78 -4 100 -4S140 4 140 32Z", k) + p("M60 26Q100 16 140 26L166 50Q100 32 34 50Z", d) + l("M60 26Q100 16 140 26", k, 3),
    thuyentruong: () => p("M42 14C50 -8 150 -8 158 14Q140 34 100 32T42 14Z", W) + p("M56 24Q100 38 144 24V38Q100 52 56 38Z", N) + p("M58 40Q100 52 142 40Q136 52 100 52T58 40Z", "#061433") + c(100, 26, 8, GO) + l("M100 21V31M96 27Q100 32 104 27", N, 1.8),
    chatri: (k) => p("M42 24Q100 4 158 24L158 34Q100 16 42 34Z", k) + p("M154 26L176 14L172 28L180 38L156 34Z", k),
    cunhan: () => p("M66 22Q100 34 134 22V42Q100 32 66 42Z", "#14295c") + p("M100 -14L166 10L100 32L34 10Z", N) + l("M100 9L156 16V36", GO, 3) + c(156, 40, 5, GO),
    tranh: (k) => p("M30 36L100 -26L170 36Q136 50 100 50T30 36Z", "#f6e2ae") + l("M60 14Q100 26 140 14M44 28Q100 44 156 28", "#d2ab62", 2.4) + l("M46 50C38 84 50 112 84 122M154 50C162 84 150 112 116 122", k, 4),
    tiectung: (k, d) => p("M100 -30L126 34Q100 24 74 34Z", k) + l("M88 2L112 10M82 18L120 28", d, 5) + c(100, -30, 7, GO),
    kinhtron: (k) => c(81, 76, 15, "none", k, 3.6) + c(119, 76, 15, "none", k, 3.6) + l("M96 74Q100 70 104 74M66 74L56 70M134 74L144 70", k, 3.4),
    kinhvuong: (k) => r(64, 62, 33, 27, "none", 7, k).replace('1.6', '4') + r(103, 62, 33, 27, "none", 7, k).replace('1.6', '4') + l("M97 72H103M64 70L56 68M136 70L144 68", k, 3.4),
    kinhbaoho: () => `<path d="M58 62Q100 52 142 62L140 88Q120 96 106 86Q100 82 94 86Q80 96 60 88Z" fill="#bfeaff" opacity=".28" stroke="#ffd34d" stroke-width="4"/>`,
    butchi: () => `<g transform="rotate(28 156 58)">` + r(153, 32, 8, 46, GO, 1) + p("M153 78L157 90L161 78Z", "#f3d9b5") + r(153, 28, 8, 7, "#f08a8a", 2) + "</g>",
    khautrang: () => l("M60 92L44 84M140 92L156 84", W, 3) + p("M60 91Q100 82 140 91L137 112Q100 126 63 112Z", "#eaf4ff") + l("M66 99Q100 92 134 99", "#a9c8ea", 2.4)
  };

  // ---------- Đồ cầm tay (gốc 0,0 ở giữa vật) ----------
  const paper = (x = "") => r(-17, -23, 34, 44, W, 3, "#9fb2cc") + x;
  const lines = (y, k = G) => l(`M-10 ${y}H10M-10 ${y + 6}H10M-10 ${y + 12}H4`, k, 2.6);
  const phone = (x = "") => r(-13, -24, 26, 46, N, 5) + r(-10, -19, 20, 35, W, 2) + x;
  const board = (x = "") => r(-25, -21, 50, 36, W, 4, "#8fa6c8") + x;
  const ITEM = {
    cv: paper(c(0, -12, 6, B) + p("M-9 2Q0 -8 9 2Z", B) + lines(8)),
    phieuluong: paper(t(0, -7, "LƯƠNG", N, 8) + lines(-1) + c(9, 14, 7, GO) + t(9, 17.5, "₫", N, 9)),
    sach: p("M0 -12Q-14 -20 -27 -13V14Q-14 7 0 15Q14 7 27 14V-13Q14 -20 0 -12Z", W) + l("M0 -12V15M-27 -13Q-14 -20 0 -12Q14 -20 27 -13V14Q14 7 0 15Q-14 7 -27 14Z", GR, 3) + l("M-20 -7Q-13 -10 -6 -6M-20 0Q-13 -3 -6 1M6 -6Q13 -10 20 -7M6 1Q13 -3 20 0", G, 2),
    hopdong: paper(t(0, -10, "HĐLĐ", N, 8) + lines(-3) + l("M-9 15Q-4 9 0 15T9 13", B, 2)) + `<g transform="rotate(35 16 8)">` + r(14, -8, 5, 24, OR, 1) + "</g>",
    bienhiring: l("M0 8V36", "#8a5a33", 5) + r(-30, -24, 60, 34, RD, 5) + t(0, -9, "TUYỂN", W, 12) + t(0, 4, "DỤNG", W, 12),
    sotay: r(-17, -22, 34, 44, "#7b4a2e", 4) + r(-17, -22, 7, 44, "#5c3420", 3) + r(-4, -12, 15, 10, W, 2) + l("M20 -20L14 16", GO, 4),
    thetu: r(-14, -22, 28, 40, W, 4, "#8fa6c8") + r(-5, -19, 10, 3, G, 1) + c(0, -5, 6, PU) + lines(6) + l("M19 -10Q24 0 19 10M25 -15Q32 0 25 15", "#22a6ee", 3),
    can: l("M0 -20V18M-12 20H12M-22 -14L22 -14", GO, 4) + p("M-31 2H-13Q-22 13 -31 2ZM13 2H31Q22 13 13 2Z", GO) + l("M-22 -14L-30 2M-22 -14L-14 2M22 -14L14 2M22 -14L30 2", "#b98412", 1.6),
    bia: c(0, -2, 24, RD) + c(0, -2, 17, W) + c(0, -2, 10, RD) + c(0, -2, 4, W) + l("M2 -4L24 -26M18 -26H25V-19", N, 3),
    hopho: r(-24, -10, 48, 28, "#c8975a", 3) + r(-24, -10, 48, 8, "#a87840", 3) + p("M-18 -10V-22H-6V-10ZM-4 -10V-26H8V-10ZM10 -10V-20H20V-10Z", W) + r(-8, 3, 16, 7, W, 2),
    loa: p("M-20 -7L14 -24V20L-20 7Z", RD) + p("M14 -24Q26 -2 14 20Z", "#ff8a7a") + r(-28, -7, 10, 14, N, 3) + l("M-12 8L-8 22", N, 6) + l("M27 -14L34 -18M29 -2H37M27 10L34 14", GO, 3),
    qua: r(-20, -8, 40, 28, "#f36b9a", 3) + r(-23, -16, 46, 11, "#ff93b8", 3) + r(-4, -16, 8, 36, GO, 0) + l("M0 -16Q-14 -32 -16 -20Q-10 -14 0 -16Q14 -32 16 -20Q10 -14 0 -16", GO, 3.4),
    sodotochuc: board(r(-7, -17, 14, 9, PU, 2) + l("M0 -8V-2M-16 3V-2H16V3M0 -2V3", N, 2) + r(-22, 3, 12, 8, "#bda8ff", 2) + r(-6, 3, 12, 8, "#bda8ff", 2) + r(10, 3, 12, 8, "#bda8ff", 2)),
    bieudonguoi: c(0, -2, 23, "#bda8ff", W, 3) + p("M0 -2V-25A23 23 0 0 1 20 10Z", PU) + c(-7, 0, 4, W) + p("M-14 13Q-7 0 0 13Z", W),
    mayanh: r(-25, -15, 50, 33, N, 6) + r(-10, -22, 18, 9, N, 3) + c(0, 1, 12, W) + c(0, 1, 9, "#22a6ee") + c(-3, -2, 3, W) + r(14, -11, 7, 5, RD, 1),
    denvong: l("M0 22V38", N, 5) + `<circle cx="0" cy="-2" r="23" fill="#fff8df" stroke="${GO}" stroke-width="6"/>` + r(-8, -17, 16, 29, N, 3) + p("M0 3L-5 -3A3 3 0 0 1 0 -7A3 3 0 0 1 5 -3Z", "#ff5c8a"),
    quangcao: board(r(-19, 0, 7, 10, "#ffb287", 1) + r(-9, -6, 7, 16, OR, 1) + r(1, -13, 7, 23, RD, 1)) + p("M8 -2L26 6L18 9L23 18L18 20L14 11L8 16Z", N),
    quatmau: ["#e0473e", "#f2b632", "#16966b", "#1b4fc4", "#7a5be0"].map((k, i) => `<g transform="rotate(${-44 + i * 22} 0 20)">${r(-7, -26, 14, 46, k, 3, W)}</g>`).join("") + c(0, 15, 2.6, W),
    tenlua: `<g transform="rotate(28)">` + p("M0 -32Q15 -14 10 12H-10Q-15 -14 0 -32Z", W) + p("M0 -32Q8 -23 10 -14H-10Q-8 -23 0 -32Z", RD) + c(0, -5, 5, "#22a6ee", N) + p("M-10 0L-19 14L-9 12ZM10 0L19 14L9 12Z", RD) + p("M-6 13Q0 36 6 13Z", GO) + "</g>",
    kinhseo: l("M9 9L24 25", N, 8) + c(-3, -4, 19, W, B, 5) + t(-3, 1, "#1", B, 14),
    thetichdiem: `<g transform="rotate(-10)">` + r(-28, -18, 56, 36, PU, 5) + [0, 1, 2, 3].map((i) => c(-18 + i * 12, 6, 4, i < 3 ? GO : "#a996ef")).join("") + p("M-14 -4L-21 -11A4 4 0 0 1 -14 -14A4 4 0 0 1 -7 -11Z", W) + "</g>",
    kegia: r(-25, -23, 50, 44, W, 3, "#8fa6c8") + l("M-25 -4H25M-25 13H25", "#8fa6c8", 3) + r(-19, -17, 9, 12, OR, 1) + r(-7, -17, 9, 12, GR, 1) + r(5, -17, 9, 12, B, 1) + r(-19, 0, 14, 11, GO, 1) + r(-2, 0, 14, 11, RD, 1) + r(8, 12, 20, 12, RD, 3) + t(18, 21, "-20%", W, 8),
    bangkhaosat: r(-19, -24, 38, 48, "#a87840", 4) + r(-15, -18, 30, 38, W, 2) + r(-8, -28, 16, 8, "#8fa6c8", 3) + l("M-11 -9L-9 -7L-5 -12M-11 1L-9 3L-5 -2M-11 11L-9 13L-5 8", GR, 2.2) + l("M0 -9H10M0 1H10M0 11H10", G, 2.6),
    dienthoaitim: phone(r(-7, -14, 14, 14, "#ffd6e2", 2) + l("M-7 5H7M-7 10H2", G, 2.4)) + r(4, -34, 26, 18, "#ff5c8a", 7) + p("M17 -20L11 -27A3.500 3.500 0 0 1 17 -30A3.500 3.500 0 0 1 23 -27Z", W),
    hopsanpham: p("M-21 -9L0 -19L21 -9V13L0 23L-21 13Z", "#22a6ee") + p("M-21 -9L0 1L21 -9L0 -19Z", "#8fdcff") + p("M0 1V23L21 13V-9Z", B) + p("M0 -38L3 -30L11 -29L5 -24L7 -16L0 -20L-7 -16L-5 -24L-11 -29L-3 -30Z", GO),
    brief: r(-24, -26, 34, 22, B, 7) + p("M-14 -6L-14 4L-4 -6Z", B) + l("M-17 -19H3M-17 -12H-4", W, 2.6) + r(-8, 0, 34, 20, OR, 7) + p("M16 18V28L6 18Z", OR) + l("M-1 7H19M-1 13H11", W, 2.6),
    pano: l("M-14 10V34M14 10V34", "#7a8aa5", 5) + r(-31, -25, 62, 37, N, 3) + r(-27, -21, 54, 29, GO, 2) + t(0, -2, "SALE!", RD, 15),
    butchito: `<g transform="rotate(24)">` + r(-7, -30, 14, 46, GO, 1) + r(-7, -36, 14, 9, "#f08a8a", 3) + p("M-7 16L0 32L7 16Z", "#f3d9b5") + p("M-3 25L0 32L3 25Z", N) + l("M0 -26V15", "#d6951a", 2) + "</g>",
    micro: r(-5, -4, 10, 34, N, 4) + c(0, -13, 13, "#8fa6c8", N, 3) + l("M-9 -17H9M-10 -11H10M-4 -23V-3M4 -23V-3", W, 1.4) + r(-15, 4, 30, 13, RD, 3) + t(0, 14, "TIN", W, 9),
    bodam: r(-11, -16, 22, 40, N, 5) + l("M6 -16V-36", N, 5) + r(-7, -11, 14, 10, "#7be0b4", 2) + l("M-6 5H6M-6 10H6M-6 15H6", "#8fa6c8", 2) + l("M16 -32Q22 -28 16 -22M21 -36Q31 -28 21 -18", OR, 2.6),
    mocxich: `<g transform="rotate(-35)" fill="none" stroke-width="7">` + `<rect x="-30" y="-9" width="32" height="18" rx="9" stroke="${B}"/><rect x="-4" y="-9" width="32" height="18" rx="9" stroke="${GO}"/>` + "</g>",
    bieudoduong: board(l("M-18 8L-8 -2L0 3L17 -13", GR, 3.4) + l("M-18 0L-6 6L6 -3L17 -4", G, 2.4) + c(17, -13, 3, GR)),
    copxien: r(-25, 2, 50, 17, "#3f9d6e", 2) + r(-25, -9, 50, 17, "#5fbf8c", 2) + r(-25, -20, 50, 17, "#86d9ac", 2) + c(0, -11.5, 6.500, W) + t(0, -8, "₫", GR, 10) + r(-6, -20, 12, 39, "none", 0, GO),
    hosovay: r(-22, -20, 44, 38, GO, 4) + r(-22, -25, 20, 9, GO, 3) + r(-16, -15, 32, 27, W, 2) + t(0, 0, "VAY", N, 11) + l("M-10 6H10", G, 2.4),
    bao: r(-24, -22, 48, 42, "#f7ecd9", 2, "#b9a27e") + t(0, -11, "ĐẦU TƯ", N, 9) + l("M-19 -6H19", N, 1.6) + l("M-18 12L-10 4L-4 8L4 -1", RD, 2.4) + l("M9 1H19M9 6H19M9 11H16", "#b9a27e", 2),
    nen: r(-26, -23, 52, 42, "#0e1830", 4) + [[-17, -4, 12, GR], [-8, -10, 12, GR], [1, -3, 11, RD], [10, -15, 14, GR], [19, -18, 9, GR]].map((a) => l(`M${a[0]} ${a[1] - 4}V${a[1] + a[2] + 4}`, a[3], 1.6) + r(a[0] - 3, a[1], 6, a[2], a[3], 1)).join(""),
    capda: r(-26, -12, 52, 34, "#5c3420", 5) + l("M-9 -12V-20H9V-12", "#5c3420", 5) + l("M-26 3H26", "#7b4a2e", 3) + r(-5, -1, 10, 8, GO, 2),
    nhamay: p("M-26 20V-4L-12 -13V-4L2 -13V-4L16 -13V20Z", "#8fa6c8") + r(17, -26, 9, 46, RD, 1) + r(17, -20, 9, 5, W, 0) + r(-20, 4, 8, 7, "#fff3c4", 1) + r(-7, 4, 8, 7, "#fff3c4", 1) + r(6, 4, 8, 16, N, 1) + c(24, -33, 5, "#dbe5f2") + c(31, -37, 4, "#dbe5f2"),
    thecanhbao: `<g transform="rotate(-8)">` + r(-28, -16, 54, 34, B, 5) + r(-28, -9, 54, 7, N, 0) + r(-22, 6, 20, 4, W, 2) + "</g>" + p("M15 -34L31 -6H-1Z", GO) + l("M15 -25V-16", N, 3) + c(15, -11, 1.8, N),
    dongho: c(0, 0, 25, W, N, 4) + l("M-16 5A17 17 0 0 1 -10 -13", GR, 5) + l("M-6 -16A17 17 0 0 1 6 -16", GO, 5) + l("M10 -13A17 17 0 0 1 16 5", RD, 5) + l("M0 5L10 -7", N, 3.4) + c(0, 5, 3.6, N) + t(0, 18, "VaR", N, 8),
    maytinh: r(-17, -25, 34, 49, N, 5) + r(-13, -21, 26, 11, "#b8efd0", 2) + [0, 1, 2].map((y) => [0, 1, 2].map((x) => r(-13 + x * 9.500, -5 + y * 9, 7, 6, x === 2 ? OR : W, 1.500)).join("")).join(""),
    hoadonhan: paper(t(0, -10, "HOÁ ĐƠN", N, 6.500) + lines(-4)) + c(14, 14, 12, W, RD, 3) + l("M14 7V14L19 17", RD, 2.6),
    kinhlupho: paper(lines(-14) + lines(4)) + l("M14 12L26 25", "#7b4a2e", 7) + `<circle cx="6" cy="3" r="12" fill="#dff3ff" fill-opacity=".85" stroke="${N}" stroke-width="4"/>` + l("M1 3L5 7L12 -1", RD, 2.8),
    condau: r(-8, -28, 16, 20, "#a0522d", 7) + r(-5, -12, 10, 10, "#7b3f20", 1) + r(-20, -4, 40, 11, "#a0522d", 3) + r(-22, 10, 44, 15, W, 3, GR) + t(0, 21, "ĐÃ CHI", GR, 9),
    binder: r(-14, -26, 32, 50, GR, 3) + r(-20, -26, 11, 50, "#0f6e4f", 2) + c(-14.500, 12, 3.4, W) + r(-6, -17, 18, 13, W, 2) + t(3, -8, "KT", N, 8) + r(18, -20, 6, 6, GO, 1) + r(18, -9, 6, 6, "#ff8ab0", 1) + r(18, 2, 6, 6, "#8fdcff", 1),
    tokhaithue: paper(t(0, -10, "THUẾ", RD, 10) + lines(-3)) + c(13, 14, 11, RD) + t(13, 18, "%", W, 13),
    banhrangxu: `<circle cx="-4" cy="-4" r="16" fill="#8fa6c8" stroke="#8fa6c8" stroke-width="8" stroke-dasharray="7 5.600"/>` + c(-4, -4, 17, "#8fa6c8") + c(-4, -4, 7, W) + c(14, 13, 12, GO, "#c98a12", 2) + t(14, 17.500, "₫", N, 12),
    khien: p("M0 -28L23 -19V0Q20 19 0 28Q-20 19 -23 0V-19Z", GR) + p("M0 -21L17 -14V0Q14 14 0 21Z", "#0f7d59") + l("M-10 0L-3 8L11 -8", W, 5),
    heodat: `<ellipse cx="0" cy="3" rx="23" ry="17" fill="#ff9fb8"/>` + r(-14, 14, 8, 11, "#f57e9d", 2) + r(7, 14, 8, 11, "#f57e9d", 2) + p("M-12 -9L-18 -21L-4 -13Z", "#f57e9d") + `<ellipse cx="22" cy="4" rx="6" ry="7" fill="#f57e9d"/>` + c(11, -2, 2, N) + l("M-4 -13H7", N, 3) + c(2, -25, 8, GO, "#c98a12"),
    hochieu: r(-18, -26, 36, 50, "#143a8a", 4) + c(0, -5, 10, "none", GO, 2.4) + l("M-10 -5H10M0 -15Q-7 -5 0 5M0 -15Q7 -5 0 5", GO, 1.6) + t(0, 16, "KYC", GO, 9),
    biennhan: r(-20, -8, 40, 31, N, 5) + p("M-13 -4V-30L-9 -26L-4 -30L0 -26L4 -30L9 -26L13 -30V-4Z", W) + l("M-8 -20H8M-8 -14H3", G, 2.4) + [0, 1, 2].map((x) => r(-13 + x * 10, 2, 6, 5, W, 1)).join("") + r(-13, 11, 26, 6, GR, 2),
    luong: board(r(-21, -15, 14, 9, "#d5e4ff", 2, B) + p("M6 -17L15 -10L6 -3L-3 -10Z", GO) + r(-1, 3, 14, 9, "#c9f0dd", 2, GR) + l("M-7 -10H-3M6 -3V3", N, 2)),
    danhthiep: `<g transform="rotate(-10)">` + r(-26, -16, 52, 32, W, 3, "#9fb2cc") + r(-26, -16, 11, 32, B, 3) + l("M-8 -6H16M-8 1H10M-8 8H5", "#9fb2cc", 2.6) + "</g>",
    banhrang: `<circle cx="-7" cy="5" r="13" fill="${B}" stroke="${B}" stroke-width="8" stroke-dasharray="6 4.200"/>` + c(-7, 5, 13, B) + c(-7, 5, 6, W) + `<circle cx="14" cy="-14" r="8" fill="${OR}" stroke="${OR}" stroke-width="7" stroke-dasharray="4.400 4"/>` + c(14, -14, 8.500, OR) + c(14, -14, 4, W),
    goihang: p("M-24 -9L0 -20L24 -9V14L0 25L-24 14Z", "#d9a566") + p("M-24 -9L0 2L24 -9L0 -20Z", "#eec48c") + p("M0 2V25L24 14V-9Z", "#bd8848") + p("M-13 -14L11 -3V6L5 3V-6L-19 -11Z", W) + r(8, 8, 11, 7, W, 1),
    xetai: r(-29, -17, 36, 28, OR, 3) + p("M7 -8H19L28 3V11H7Z", N) + p("M12 -4H18L23 3H12Z", "#bfeaff") + c(-17, 13, 7, "#2b3a55", W, 2) + c(17, 13, 7, "#2b3a55", W, 2) + l("M-23 -8H-3M-23 -1H-9", W, 3),
    chiakhoa: c(-10, -10, 13, GO, "#c98a12", 2) + c(-10, -10, 5, W) + l("M-1 -1L20 20", GO, 7) + l("M11 11L18 4M18 18L25 11", GO, 5),
    dondathang: r(-13, -26, 34, 42, "#dfe9f7", 3, "#9fb2cc") + r(-21, -19, 34, 44, W, 3, "#9fb2cc") + t(-4, -7, "ĐƠN HÀNG", N, 5.800) + `<g transform="translate(-4 0)">${lines(1)}</g>` + l("M-13 -23V-12Q-13 -8 -9 -8", "#7a8aa5", 2.6),
    cauthuytinh: p("M-16 16H16L20 26H-20Z", "#7b4a2e") + c(0, -4, 21, "#cfe6ff", PU, 2.4) + l("M-13 4L-5 -4L2 1L13 -12", B, 3.2) + p("M8 -13H14V-7Z", B) + c(-9, -13, 4, W),
    xedaymua: l("M-30 -20H-22L-14 9H18L25 -12H-19", N, 4) + r(-13, -26, 14, 13, GO, 2) + r(4, -22, 13, 9, RD, 2) + c(-9, 19, 5, N) + c(13, 19, 5, N),
    laptophd: r(-24, -21, 48, 32, N, 4) + r(-20, -17, 40, 24, W, 2) + p("M-30 11H30L25 19H-25Z", "#8fa6c8") + p("M-5 -12L8 -5L-5 2Z", GR) + c(20, -21, 9, "#ff5c8a") + p("M20 -16L15 -21A2.800 2.800 0 0 1 20 -24A2.800 2.800 0 0 1 25 -21Z", W),
    kanban: r(-27, -23, 54, 43, W, 4, "#8fa6c8") + l("M-9 -19V16M9 -19V16", G, 2) + r(-23, -17, 11, 10, GO, 1) + r(-23, -4, 11, 10, "#ff8ab0", 1) + r(-5, -17, 11, 10, "#8fdcff", 1) + r(13, -17, 11, 10, "#86d9ac", 1) + r(13, -4, 11, 10, "#86d9ac", 1),
    onghe: l("M-20 -10Q0 -30 20 -10", RD, 11) + r(-28, -14, 16, 17, RD, 5) + r(12, -14, 16, 17, RD, 5) + r(-13, 6, 26, 15, W, 6, RD) + l("M-6 13H-5M0 13H1M6 13H7", RD, 3.4),
    lich: r(-22, -20, 44, 41, W, 4, "#9fb2cc") + r(-22, -20, 44, 12, RD, 4) + l("M-11 -25V-15M11 -25V-15", N, 3.4) + [0, 1, 2, 3].map((x) => c(-14 + x * 9, 0, 2.4, G) + c(-14 + x * 9, 11, 2.4, x === 2 ? RD : G)).join("") + c(4, 11, 6, "none", RD, 2),
    pheu: p("M-25 -23H25L8 0V21L-8 13V0Z", "#22a6ee") + p("M-25 -23H25L18 -14H-18Z", "#8fdcff") + c(-12, -29, 3.4, GO) + c(2, -32, 3.4, OR) + c(14, -28, 3.4, GR) + c(0, 30, 4, GO),
    giohang: p("M-24 -3H24L18 22H-18Z", GR) + l("M-14 -3Q0 -30 14 -3", "#0f6e4f", 4) + p("M-16 -3Q-15 -17 -7 -15L-4 -3ZM2 -3V-19H11V-3Z", OR) + c(17, -8, 7, RD) + l("M-12 4L-10 16M0 4V16M12 4L10 16", W, 2),
    bangia: r(-19, -26, 38, 50, N, 5) + r(-15, -21, 30, 38, W, 2) + r(-11, -17, 22, 14, "#d5e4ff", 2) + t(0, 6, "GÓI A", N, 8) + r(-10, 9, 20, 6, GR, 2),
    toKhaiHQ: paper(t(0, -11, "HẢI QUAN", B, 6) + lines(-5)) + `<g transform="rotate(-16 10 12)">` + c(10, 12, 12, "none", RD, 2.6) + t(10, 15, "OK", RD, 9) + "</g>",
    tau: p("M-32 6H32L24 22H-24Z", RD) + r(-25, -6, 14, 12, B, 1) + r(-10, -6, 14, 12, GO, 1) + r(-18, -18, 14, 12, GR, 1) + r(8, -18, 13, 24, W, 2, "#9fb2cc") + r(11, -14, 7, 5, "#22a6ee", 1) + l("M-32 28Q-24 23 -16 28T0 28T16 28T32 28", "#22a6ee", 3),
    sungquet: `<g transform="scale(-1 1)">` + p("M-22 -20H12Q20 -20 20 -11V-5H-22Z", N) + p("M-6 -5H8L4 23H-10Z", OR) + r(-26, -18, 6, 11, RD, 1) + l("M-32 -13H-46M-31 -7L-44 0M-31 -19L-44 -26", RD, 2.6) + "</g>",
    pallet: r(-25, 14, 50, 5, "#a87840", 1) + r(-25, 23, 50, 4, "#a87840", 1) + r(-22, 18, 7, 6, "#7b4a2e", 0) + r(-3, 18, 7, 6, "#7b4a2e", 0) + r(15, 18, 7, 6, "#7b4a2e", 0) + r(-22, -8, 21, 21, "#d9a566", 2) + r(1, -8, 21, 21, "#c8975a", 2) + r(-11, -29, 21, 20, "#eec48c", 2) + l("M-12 -8V0M12 -8V0M0 -29V-22", W, 4),
    cole: `<g transform="rotate(35)">` + r(-5, -14, 10, 42, "#8fa6c8", 4) + p("M-14 -30L-6 -26V-18H6V-26L14 -30Q19 -14 6 -8H-6Q-19 -14 -14 -30Z", "#8fa6c8") + c(0, 21, 2.6, W) + "</g>",
    container: r(-31, -16, 62, 34, "#1f7ad6", 2) + l("M-23 -11V13M-15 -11V13M-7 -11V13M1 -11V13", "#0d4f9a", 3) + r(8, -16, 23, 34, "#2f90f0", 2) + l("M19.500 -16V18M15 -3V5M24 -3V5", "#0d4f9a", 2) + l("M-26 -16L0 -34L26 -16", "#7a8aa5", 2.6),
    laptopcot: r(-24, -22, 48, 33, N, 4) + r(-20, -18, 40, 25, W, 2) + r(-15, -5, 6, 9, "#8db4ff", 1) + r(-6, -10, 6, 14, B, 1) + r(3, -14, 6, 18, GR, 1) + r(12, -8, 5, 12, OR, 1) + p("M-30 11H30L25 19H-25Z", "#8fa6c8"),
    manhinh: r(-28, -24, 56, 38, "#0e1830", 4) + r(-23, -19, 21, 13, "#1c2f57", 2) + r(2, -19, 21, 13, "#1c2f57", 2) + l("M-20 -10L-14 -15L-9 -11L-5 -16", "#62f4ff", 2) + t(12.500, -9, "+18%", "#7be0b4", 7) + [0, 1, 2, 3, 4, 5].map((i) => r(-22 + i * 7.600, 9 - [5, 8, 4, 10, 7, 11][i], 5, [5, 8, 4, 10, 7, 11][i], i % 2 ? GO : "#22a6ee", 1)).join("") + r(-3, 14, 6, 8, "#7a8aa5", 0) + r(-13, 21, 26, 4, "#7a8aa5", 2),
    khodulieu: [16, 2, -12].map((y, i) => p(`M-21 ${y - 6}V${y + 6}Q0 ${y + 18} 21 ${y + 6}V${y - 6}Z`, ["#0b3a9e", B, "#3f7df0"][i]) + `<ellipse cx="0" cy="${y - 6}" rx="21" ry="7" fill="${["#1b4fc4", "#3f7df0", "#9cc4ff"][i]}"/>` + c(13, y + 6, 2.2, "#62f4ff")).join(""),
    thuab: r(-28, -22, 25, 42, N, 4) + r(3, -22, 25, 42, N, 4) + r(-25, -17, 19, 31, "#d5e4ff", 2) + r(6, -17, 19, 31, "#c9f0dd", 2) + t(-15.500, 4, "A", B, 16) + t(15.500, 4, "B", GR, 16),
    nut: l("M-17 -12L16 -15M-17 -12L-4 14M16 -15L-4 14M16 -15L20 12M-4 14L20 12", "#8fa6c8", 3) + c(-17, -12, 9, B, W, 2) + c(16, -15, 8, PU, W, 2) + c(-4, 14, 8, GR, W, 2) + c(20, 12, 6, OR, W, 2),
    binhthi: p("M-7 -26H7V-8L22 18Q23 25 15 25H-15Q-23 25 -22 18L-7 -8Z", "#e4f3ff") + p("M-14 4H14L22 18Q23 25 15 25H-15Q-23 25 -22 18Z", "#22a6ee") + l("M-10 -26H10", N, 4) + c(-7, 14, 3, W) + c(5, 18, 4, W) + c(4, 8, 2.400, W) + c(1, -14, 2.400, "#22a6ee"),
    nganthe: r(-26, -20, 52, 40, "#9a7a55", 4) + [[-22, -16], [2, -16], [-22, 3], [2, 3]].map((a) => r(a[0], a[1], 20, 14, "#c8a77d", 2) + r(a[0] + 4, a[1] + 3, 12, 5, W, 1) + r(a[0] + 7, a[1] + 10, 6, 2, "#6b4e30", 1)).join(""),
    khoigach: p("M0 -29L15 -21V-6L0 2L-15 -6V-21Z", "#8a74ee") + p("M0 -13V2L15 -6V-21Z", "#6f4fe0") + p("M-15 -3L0 5V20L-15 28L-30 20V5Z", "#22a6ee") + p("M-15 13V28L0 20V5Z", "#1577bb") + p("M15 -3L30 5V20L15 28L0 20V5Z", GO) + p("M15 13V28L30 20V5Z", "#cf9116"),
    bangloi: r(-27, -22, 54, 42, W, 3, "#8fa6c8") + r(-27, -22, 54, 10, N, 3) + l("M-27 -2H27M-27 8H27M-9 -12V20M9 -12V20", G, 1.8) + r(-8, -1, 16, 8, RD, 1) + l("M14 -7L17 -5L22 -10M-22 14L-19 16L-14 11", GR, 2.4) + t(0, 6.500, "!", W, 8),
    thanhtruot: r(-25, -22, 50, 43, W, 5, "#8fa6c8") + l("M-17 -11H17M-17 0H17M-17 11H17", G, 4) + l("M-17 -11H5M-17 0H-6M-17 11H10", B, 4) + c(6, -11, 5, OR, W, 2) + c(-6, 0, 5, GR, W, 2) + c(11, 11, 5, PU, W, 2)
  };
  const chest = (s, k = W) => t(100, 164, s, k, 15);
  const press = `<g transform="rotate(-8 126 14)">${r(112, 4, 28, 13, W, 1)}${t(126, 14, "BÁO", RD, 9)}</g>`;

  // ---------- 83 bộ: [áo, [màu, màu đậm, màu phụ], cổ, mũ/kính[], đồ cầm] ----------
  const O = {
    HR_001: ["blazer", ["#6f55d8", "#5439b8"], ["the", PU], [["kinhtron", GO]], "cv"],
    HR_002: ["gile", ["#5b6fa8", "#3f5288", PU], null, [["luoichai", "#8a74ee"]], "phieuluong"],
    HR_003: ["knit", ["#2fa37a", "#1f7d5c"], null, [["cunhan"]], "sach"],
    HR_004: ["cardigan", ["#e58aa8", "#c96586"], ["the", "#c96586"], [], "hopdong"],
    HR_005: ["tee", ["#e0473e", "#b8322a", chest("JOIN")], null, [["luoitrai", "#e0473e", "#b8322a"]], "bienhiring"],
    HR_006: ["suit", ["#7b5a8e", "#5e4170", "#f2b632"], null, [], "sotay"],
    HR_007: ["polo", ["#5a7fd6", "#3c5fb4"], ["the", "#22a6ee"], [["chuptai", "#5a7fd6", N]], "thetu"],
    HR_008: ["shirt", ["#cfe0fb", "#8fb0e6", "#5439b8"], null, [["baoho", W, "#d3deec"]], "can"],
    HR_009: ["blazer", ["#c0452f", "#97301e", "#fff3e0"], null, [["kinhvuong", W]], "bia"],
    HR_010: ["shirt", ["#e9ddff", "#a78bf0"], ["the", "#5439b8"], [], "hopho"],
    HR_011: ["varsity", ["#7a5be0", "#f2b632", chest("N")], null, [], "loa"],
    HR_012: ["tee", ["#ffb23e", "#e08a12", p("M100 178L86 163A8 8 0 0 1 100 155A8 8 0 0 1 114 163Z", RD)], ["coi", RD], [["tiectung", "#f36b9a", W]], "qua"],
    HR_013: ["cardigan", ["#4c6a5d", "#35503f", "#f4ead6"], null, [["kinhtron", "#e9c46a"]], "sodotochuc"],
    HR_014: ["hoodie", ["#8a74ee", "#6f4fe0", chest("HR%")], null, [["kinhvuong", "#ffd34d"]], "bieudonguoi"],
    MKT_001: ["overall", ["#3f6fb5", "#2c5391", "#ffe3b3"], null, [["taibeo", "#ffd98a", "#eebb55"]], "mayanh"],
    MKT_002: ["jacket", ["#ff8ab0", "#e0608b"], null, [["chuptai", "#ff8ab0", W]], "denvong"],
    MKT_003: ["hoodie", ["#ee7a2a", "#c65c12", chest("ROAS").replace('"15"', '"12"')], null, [], "quangcao"],
    MKT_004: ["knit", ["#23262f", "#3b404d"], null, [["noi", RD, "#a92a22"]], "quatmau"],
    MKT_005: ["jacket", ["#1b3a6b", "#10284f", "#ff8f3f"], null, [["kinhbaoho"]], "tenlua"],
    MKT_006: ["tee", ["#1f7ad6", "#125aa6", chest("SEO")], null, [["kinhvuong", "#7be0b4"]], "kinhseo"],
    MKT_007: ["blouse", ["#f6e9ff", "#8a5be0", "#8a5be0"], null, [], "thetichdiem"],
    MKT_008: ["polo", ["#e0473e", "#f2b632"], ["the", N], [["luoitrai", W, "#e0473e"]], "kegia"],
    MKT_009: ["shirt", ["#bfe6d2", "#4fae86"], ["the", GR], [["taibeo", "#8fc9ad", "#5da583"]], "bangkhaosat"],
    MKT_010: ["hoodie", ["#ff5c8a", "#d93a69"], ["tainghe", "#62d6f4"], [], "dienthoaitim"],
    MKT_011: ["knit", ["#15181f", "#2b303c"], null, [["tongdai", "#5b6b86"]], "hopsanpham"],
    MKT_012: ["blazer", ["#f2b632", "#cf9116", N], null, [], "brief"],
    MKT_013: ["gile", ["#23262f", "#4b5263", OR], null, [["kinhtron", OR]], "pano"],
    MKT_014: ["shirt", ["#f7ecd9", "#c9a86a"], ["no", "#7b4a2e"], [["butchi"]], "butchito"],
    MKT_015: ["blazer", ["#e9edf5", "#c3cddd", N], ["the", RD], [["phot", "#8a8f9c", "#4b5263", press]], "micro"],
    MKT_016: ["tee", ["#15181f", "#3a4150", chest("CREW").replace('"15"', '"12"')], null, [["tongdai", OR]], "bodam"],
    MKT_017: ["varsity", ["#16966b", "#f4f7fc", chest("L")], null, [["luoitrai", "#16966b", "#0f6e4f"]], "mocxich"],
    FIN_001: ["gile", ["#1f6f55", "#124a38", "#f2b632"], null, [], "bieudoduong"],
    FIN_002: ["suit", ["#205c46", "#123f2f", "#f2b632"], null, [["kinhtron", W]], "copxien"],
    FIN_003: ["shirt", ["#ffffff", "#9fb2cc", "#16966b"], ["the", GR], [["kinhvuong", "#7be0b4"]], "hosovay"],
    FIN_004: ["cardigan", ["#7b4a2e", "#5c3420"], null, [["kinhtron", "#f2b632"]], "bao"],
    FIN_005: ["shirt", ["#9cc4ff", "#3f7df0", "#e0473e"], null, [["tongdai", "#3f7df0"]], "nen"],
    FIN_006: ["suit", ["#1a2238", "#0c1222", "#b8322a"], null, [], "capda"],
    FIN_007: ["suit", ["#1b4fc4", "#0f3590", "#8fdcff"], null, [["baoho", W, "#d3deec"]], "nhamay"],
    FIN_008: ["shirt", ["#d9f3e6", "#4fae86", "#0b1f4d"], null, [], "thecanhbao"],
    FIN_009: ["gile", ["#3a4766", "#242e47", "#ee7a2a"], null, [["chuptai", "#ee7a2a", N]], "dongho"],
    FIN_010: ["gile", ["#7b4a2e", "#5c3420", "#16966b"], null, [["luoichai", "#2fae7c"]], "maytinh"],
    FIN_011: ["cardigan", ["#3c8f9c", "#286b76", "#eafcff"], null, [["kinhvuong", "#ff8a7a"]], "hoadonhan"],
    FIN_012: ["coat", ["#a7855a", "#7c5f3b", "#f4ead6"], null, [["thamtu", "#a7855a", "#7c5f3b"]], "kinhlupho"],
    FIN_013: ["shirt", ["#e6f4ec", "#16966b"], ["the", GR], [["luoichai", "#16966b"]], "condau"],
    FIN_014: ["suit", ["#4a5468", "#343c4d", "#16966b"], ["the", GR], [], "binder"],
    FIN_015: ["gile", ["#a92a22", "#7f1b15", "#0b1f4d"], null, [["kinhtron", "#cbd8ea"]], "tokhaithue"],
    FIN_016: ["polo", ["#4a6fa8", "#2f4f80"], null, [["baoho", "#4da3ff", "#1f6be8"]], "banhrangxu"],
    FIN_017: ["blazer", ["#0f7d59", "#0a5a40", W], ["the", N], [["kinhvuong", W]], "khien"],
    FIN_018: ["blouse", ["#ffffff", "#0f7d59", "#16966b"], ["the", "#f2b632"], [], "heodat"],
    FIN_019: ["coat", ["#33405e", "#1f2942", "#cbd8ea"], null, [["phot", "#33405e", "#1f2942"]], "hochieu"],
    FIN_020: ["apron", ["#16966b", "#0f6e4f", "#e6f4ec"], null, [["butchi"]], "biennhan"],
    OPS_001: ["hoodie", ["#22a6ee", "#1577bb"], ["the", N], [["kinhtron", W]], "luong"],
    OPS_002: ["suit", ["#c65c12", "#96420a", "#0b1f4d"], null, [], "danhthiep"],
    OPS_003: ["polo", ["#0b1f4d", "#ee7a2a"], ["the", OR], [], "banhrang"],
    OPS_004: ["jacket", ["#6f9fd8", "#4a7ab4"], null, [["luoitrai", "#ee7a2a", "#c65c12"]], "goihang"],
    OPS_005: ["hivis", ["#ee7a2a", "#c65c12", "#0b1f4d"], null, [["tongdai", OR]], "xetai"],
    OPS_006: ["suit", ["#5e4170", "#432c52", "#f2b632"], null, [["kinhvuong", GO]], "chiakhoa"],
    OPS_007: ["blouse", ["#fff1de", "#ee7a2a", "#ffb35c"], ["the", N], [["butchi"]], "dondathang"],
    OPS_008: ["cardigan", ["#4a3f9e", "#33297a", "#e4dcff"], null, [["phot", "#4a3f9e", "#f2b632", c(100, 8, 4, GO)]], "cauthuytinh"],
    OPS_009: ["shirt", ["#ffd9b0", "#d98a3c", "#7b4a2e"], ["thuoc"], [], "xedaymua"],
    OPS_010: ["polo", ["#17a2a2", "#0d7777"], ["the", "#ff5c8a"], [["tongdai", "#17a2a2"]], "laptophd"],
    OPS_011: ["hoodie", ["#4b5263", "#343a49", chest("SCRUM").replace('"15"', '"10"')], null, [["len", "#ee7a2a", "#c65c12"]], "kanban"],
    OPS_012: ["blouse", ["#1b4fc4", "#0f3590", "#ff8a7a"], ["the", RD], [["tongdai", RD]], "onghe"],
    OPS_013: ["shirt", ["#dfe8f5", "#7a8aa5"], ["the", OR], [["baoho", "#ee7a2a", "#c65c12"]], "lich"],
    OPS_014: ["gile", ["#ee7a2a", "#c65c12", "#0b1f4d"], null, [["kinhvuong", "#8fdcff"]], "pheu"],
    OPS_015: ["apron", ["#2f8f4e", "#1f6b38", "#fff7e0"], ["the", OR], [["luoitrai", "#2f8f4e", "#1f6b38"]], "giohang"],
    OPS_016: ["blazer", ["#22a6ee", "#1577bb", W], ["the", OR], [], "bangia"],
    SC_001: ["shirt", ["#ffffff", "#1b4fc4", "#0b1f4d"], ["the", B], [["kinhtron", "#22a6ee"]], "toKhaiHQ"],
    SC_002: ["suit", ["#0b1f4d", "#061433", "#f2b632"], null, [["thuyentruong"]], "tau"],
    SC_003: ["hivis", ["#c6e82e", "#9cba12", "#1f4fb0"], null, [["baoho", "#ffd34d", "#dba514"]], "sungquet"],
    SC_004: ["hivis", ["#ffd34d", "#dba514", "#3a4150"], null, [["luoitrai", "#3a4150", "#1f2530"]], "pallet"],
    SC_005: ["overall", ["#1f6fb8", "#124c85", "#cfe6fb"], null, [["trumtoc"], ["khautrang"]], "cole"],
    SC_006: ["jacket", ["#1577bb", "#0d4f80", "#ffffff"], null, [["luoitrai", "#ffffff", "#1577bb"]], "container"],
    DATA_001: ["hoodie", ["#1b4fc4", "#0f3590", chest("SQL")], null, [["kinhtron", "#ffd34d"]], "laptopcot"],
    DATA_002: ["shirt", ["#223a78", "#8db4ff"], ["the", "#22a6ee"], [["kinhvuong", "#22a6ee"]], "manhinh"],
    DATA_003: ["overall", ["#3a4150", "#1f2530", "#8fdcff"], null, [["baoho", "#22a6ee", "#1577bb"]], "khodulieu"],
    DATA_004: ["tee", ["#16b1a0", "#0b8073", chest("A/B")], ["tainghe", "#f2b632"], [], "thuab"],
    DATA_005: ["jacket", ["#5a4fcf", "#3f35a6", "#dcd6ff"], null, [["kinhtron", W], ["butchi"]], "nut"],
    DATA_006: ["coat", ["#ffffff", "#b8c8dd", "#22a6ee"], null, [["kinhbaoho"]], "binhthi"],
    DATA_007: ["cardigan", ["#8a6d3b", "#66502a", "#fff7e0"], ["the", "#8a6d3b"], [["kinhtron", "#d9a566"]], "nganthe"],
    DATA_008: ["blazer", ["#3d5a80", "#293f5c", "#e0f0ff"], null, [["baoho", "#8a74ee", "#6f4fe0"]], "khoigach"],
    DATA_009: ["coat", ["#dff5ea", "#4fae86", "#0b1f4d"], null, [["luoichai", "#22a6ee"]], "bangloi"],
    DATA_010: ["varsity", ["#ee7a2a", "#0b1f4d", chest("PO")], null, [["chuptai", "#ee7a2a", N]], "thanhtruot"]
  };

  function vaviOutfit(id) {
    const o = O[id];
    if (!o) return null;
    const [kind, col, neck, head, item] = o;
    const a = TOP[kind](...col);
    const L = (d, w) => l(d, a.s, w);
    return {
      torso: a.o,
      armL: L("M65 141L52 157", 17), armR: L("M135 141L148 157", 17),
      foreL: a.short ? "" : L("M51 158L47 167", 16) + l("M54 173.5L38 169.5", a.u, 4.5),
      foreR: a.short ? "" : L("M149 158L153 167", 16) + l("M146 173.5L162 169.5", a.u, 4.5),
      neck: (a.hood ? p("M64 131C68 117 132 117 136 131C128 142 72 142 64 131Z", a.hood) + l("M88 137V152M112 137V152", W, 3) : "") + (a.turtle ? r(80, 117, 40, 15, a.turtle, 6) : "") + (neck ? NECK[neck[0]](neck[1]) : ""),
      head: head.map((h) => HEAD[h[0]](...h.slice(1))).join(""),
      hand: `<g transform="translate(183 164)">${ITEM[item]}</g>`
    };
  }
  root.vaviOutfit = vaviOutfit;
  root.vaviOutfitIds = Object.keys(O);
  if (typeof module !== "undefined") module.exports = { vaviOutfit, vaviOutfitIds: Object.keys(O) };
})(typeof window !== "undefined" ? window : globalThis);
