/* ==========================================================================
   Seoul 2026/27 Travel Guide — Interactive Leaflet Real-Coordinate Maps
   Powers both Day 1 Hongdae-Yeonnam street map (index.html) and NYE Seoul map (nye.html)
   Privacy note: Homestay marker uses the general Yeonnam-dong area only.
   ========================================================================== */
(() => {
  if (typeof L === 'undefined') return;

  function addWarmBaseLayer(map) {
    L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      subdomains: 'abc',
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap · HOT',
    }).addTo(map);
  }

  function makePinIcon(label, variant, isWide) {
    return L.divIcon({
      className: 'lf-pin-wrap',
      html: `<span class="lf-pin lf-pin--${variant}${isWide ? ' lf-pin--wide' : ''}">${label}</span>`,
      iconSize: isWide ? [40, 26] : [28, 28],
      iconAnchor: isWide ? [20, 13] : [14, 14],
      popupAnchor: [0, -16],
    });
  }

  function popupHtml(item) {
    const imgHtml = item.img
      ? `<div class="lf-pop-img"><img src="${item.img}" alt="${item.title}" loading="lazy" /></div>`
      : '';
    const jumpHtml = item.anchor
      ? `<a class="lf-pop-btn lf-pop-btn--primary" href="#${item.anchor}">看下方详情 ↓</a>`
      : '';
    const naverHtml = item.naver
      ? `<a class="lf-pop-btn" href="${item.naver}" target="_blank" rel="noopener noreferrer">Naver 导航 ↗</a>`
      : '';
    return `
      <div class="lf-pop">
        ${imgHtml}
        <div class="lf-pop-body">
          <div class="lf-pop-time">${item.time}</div>
          <div class="lf-pop-title">${item.title}</div>
          <p class="lf-pop-desc">${item.desc}</p>
          <div class="lf-pop-actions">${jumpHtml}${naverHtml}</div>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     1. DAY 1 HONGDAE -> YEONNAM REAL STREET MAP (index.html)
     ======================================================================== */
  const d1Container = document.querySelector('[data-d1-leaflet]');
  if (d1Container) {
    const mapEl = d1Container.querySelector('#d1-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.5558, 126.9242],
      zoom: 15,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    // Real OSRM street-following Hongdae walking paths + Gongdeok subway leg
    const ROUTE_MORNING = [
      [37.55752, 126.92495], // Hongik Univ. Station
      [37.55460, 126.93580], // Sinchon direction
      [37.54448, 126.95136], // Gongdeok Station
      [37.54107, 126.94908], // Fritz Coffee Dohwa
    ];

    const ROUTE_SOUTH = [
      [37.55753, 126.92547], [37.55769, 126.92504], [37.55848, 126.92610],
      [37.55524, 126.92146], [37.55431, 126.92225], [37.55285, 126.92220],
      [37.55156, 126.92109], // Blue Elephant
      [37.55180, 126.91990], // COYSEIO HOUSE
      [37.55040, 126.91960],
      [37.54936, 126.91941], // Gentle Monster
      [37.54890, 126.92200], // SCULPTOR
      [37.55060, 126.92235],
      [37.55229, 126.92261], // Gukbogam Lunch
    ];

    const ROUTE_NORTH = [
      [37.55229, 126.92261], [37.55460, 126.92350], [37.55680, 126.92440],
      [37.55769, 126.92504], [37.55855, 126.92525], // Hetras
      [37.55910, 126.92480], // CARLYN
      [37.55966, 126.92437], // Salt Bread
      [37.56033, 126.92389], [37.56230, 126.92240], // Yeonnam Homestay
    ];

    const ROUTE_OATS = [
      [37.56230, 126.92240],
      [37.56547, 126.92194],
    ];

    const polyMorning = L.polyline(ROUTE_MORNING, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.8 }).addTo(map);
    const polySouth = L.polyline(ROUTE_SOUTH, { color: '#c46246', weight: 4.5, opacity: 0.92 }).addTo(map);
    const polyNorth = L.polyline(ROUTE_NORTH, { color: '#3f6651', weight: 4.5, opacity: 0.92 }).addTo(map);
    const polyOats = L.polyline(ROUTE_OATS, { color: '#9c6416', weight: 2.5, dashArray: '4 5', opacity: 0.7 }).addTo(map);

    const D1_STOPS = [
      {
        id: 'stop-fritz', phase: 'morning', label: '1', variant: 'cobalt',
        coords: [37.541067, 126.949077],
        time: '① 07:35 - 09:40 · 早饭回血',
        title: 'Fritz Coffee 桃花总店（孔德站）',
        desc: '弘大存箱后坐 1 站地铁即达，复古韩屋吃现烤羊角包 + 拿铁 + 化妆。',
        img: './assets/images/d1-fritz.webp',
        anchor: 'stop-fritz',
        naver: 'https://map.naver.com/p/search/%ED%94%84%EB%A6%B3%EC%B8%A0+%EB%8F%84%ED%99%94%EC%A0%90',
      },
      {
        id: 'stop-daiso', phase: 'south', label: '2', variant: 'terra',
        coords: [37.55776, 126.92560],
        time: '② 10:00 - 10:45 · 4 号口',
        title: 'Daiso 大创 7 层旗舰店',
        desc: '踩点开门扫暖宝宝、袜子、美妆工具与伴手礼（弘大 OY 留给圣水 N 店）。',
        img: './assets/images/d1-daiso.webp',
        anchor: 'stop-daiso',
        naver: 'https://map.naver.com/p/search/%EB%8B%A4%EC%9D%B4%EC%86%8C+%ED%99%8D%EB%8C%802%ED%98%B8%EC%A0%90',
      },
      {
        id: 'stop-nyunyu', phase: 'south', label: '3', variant: 'terra',
        coords: [37.554315, 126.922245],
        time: '③ 10:55 - 11:35 · 9 号口',
        title: 'NYUNYU 弘大店',
        desc: '踩 11:00 开门第一波挑耳饰、帽子、发夹和轻便小包，可现场退税。',
        img: './assets/images/d1-nyunyu.webp',
        anchor: 'stop-nyunyu',
        naver: 'https://map.naver.com/p/search/%EB%89%B4%EB%89%B4+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
      {
        id: 'stop-blueelephant', phase: 'south', label: '4', variant: 'terra',
        coords: [37.551564, 126.921088],
        time: '④ 11:40 - 12:00 · 墨镜平替',
        title: 'Blue Elephant 弘大旗舰店',
        desc: '约 49,900 韩元高颜值墨镜平替，修饰亚洲脸型，4 人互相帮挑超好玩。',
        img: './assets/images/d1-blueelephant.webp',
        anchor: 'stop-blueelephant',
        naver: 'https://map.naver.com/p/search/%EB%B8%94%EB%A3%A8%EC%97%98%EB%A6%AC%ED%8E%80%ED%8A%B8+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-coyseio', phase: 'south', label: '5', variant: 'terra',
        coords: [37.55180, 126.91990],
        time: '⑤ 12:00 - 12:25 · 12:00 开门',
        title: 'COYSEIO HOUSE 弘大旗舰店',
        desc: '距 Blue Elephant 仅步 2 分！甜酷风蝴蝶结包、猫咪 Tee 与针织开衫首尔最全旗舰店。',
        img: './assets/images/d1-coyseio.webp',
        anchor: 'stop-coyseio',
        naver: 'https://map.naver.com/p/search/%EC%BD%94%EC%9D%B4%EC%84%B8%EC%9D%B4%EC%98%A4+%ED%95%98%EC%9A%B0%EC%8A%A4',
      },
      {
        id: 'stop-gm', phase: 'south', label: '6', variant: 'terra',
        coords: [37.549362, 126.919414],
        time: '⑥ 12:30 - 12:50 · 只试戴记型号',
        title: 'Gentle Monster 弘大旗舰店',
        desc: '最西南端艺术展厅：只试戴拍型号，回免税店 App 叠金卡买更省几百块！',
        img: './assets/images/d1-gm.webp',
        anchor: 'stop-gm',
        naver: 'https://map.naver.com/p/search/%EC%A0%A0%ED%8B%80%EB%AA%AC%EC%8A%A4%ED%84%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-sculptor', phase: 'south', label: '7', variant: 'terra',
        coords: [37.54890, 126.92200],
        time: '⑦ 13:00 - 13:25 · 13:00 刚开门',
        title: 'SCULPTOR 弘大/上水旗舰店',
        desc: '距 GM 向东仅步 3 分！美式复古 Y2K 卫衣与帽饰唯一常驻旗舰店，逛完北走吃午饭。',
        img: './assets/images/d1-sculptor.webp',
        anchor: 'stop-sculptor',
        naver: 'https://map.naver.com/p/search/%EC%8A%A4%EC%BB%AC%ED%94%84%ED%84%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-gukbogam', phase: 'south', label: '8', variant: 'rose',
        coords: [37.552287, 126.922610],
        time: '⑧ 13:30 - 14:35 · Day 1 午饭',
        title: '国宝鉴 弘大本店（국보감）',
        desc: '从 SCULPTOR 北步 4 分！完美错峰吃土豆脊骨汤 + 白切菜包肉 + 爆浆芝士炒饭。',
        img: './assets/images/d1-gukbogam.webp',
        anchor: 'stop-gukbogam',
        naver: 'https://map.naver.com/p/search/%EA%B5%AD%EB%B3%B4%EA%B0%90+%ED%99%8D%EB%8C%80%EB%B3%B8%EC%A0%90',
      },
      {
        id: 'stop-hetras', phase: 'north', label: '9', variant: 'sage',
        coords: [37.55855, 126.92525],
        time: '⑨ 14:45 - 15:00 · 香氛伴手礼',
        title: 'Hetras 弘大/延南香氛店',
        desc: '2026 新开集装箱风香氛店，Hotel Wood 无火香薰和护手霜伴手礼必闻。',
        img: './assets/images/d1-hetras.webp',
        anchor: 'stop-hetras',
        naver: 'https://map.naver.com/p/search/%ED%97%A4%ED%8A%B8%EB%9D%BC%EC%8A%A4+%ED%99%8D%EB%8C%80%EC%A0%90',
      },
      {
        id: 'stop-carlyn', phase: 'north', label: '10', variant: 'sage',
        coords: [37.55910, 126.92480],
        time: '⑩ 15:00 - 15:15 · 云朵包旗舰店',
        title: 'CARLYN 延南新旗舰店',
        desc: '2026 新搬来的云朵包旗舰店（距 Hetras 仅步 2 分，注意 19:00 关门）。',
        img: './assets/images/d1-carlyn.webp',
        anchor: 'stop-carlyn',
        naver: 'https://map.naver.com/p/search/%EC%B9%BC%EB%A6%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'stop-saltbread', phase: 'north', label: '11', variant: 'sage',
        coords: [37.55966, 126.92437],
        time: '⑪ 15:15 - 15:25 · 现烤盐面包',
        title: '自然岛盐面包 延南店',
        desc: '一袋 4 个约 12,000 韩元，刚好一人一个现烤热黄油盐面包带回民宿吃！',
        img: './assets/images/d1-saltbread.webp',
        anchor: 'stop-saltbread',
        naver: 'https://map.naver.com/p/search/%EC%9E%90%EC%97%B0%EB%8F%84%EC%86%8C%EA%B8%88%EB%B9%B5+%EC%97%B0%EB%82%A8',
      },
      {
        id: 'stop-checkin', phase: 'north', label: '宿', variant: 'ink',
        coords: [37.56230, 126.92240],
        time: '🏠 15:30 - 18:00 · 入住补觉',
        title: '延南洞民宿（弘大 3 号口）',
        desc: '弘大 3 号口取 4 个箱子步行 8-11 分钟入住，洗澡午睡回血至 18:00 跨年！',
        anchor: 'stop-checkin',
      },
      {
        id: 'stop-oats', phase: 'north', label: '☕', variant: 'amber',
        coords: [37.565466, 126.921940],
        time: '机动点位 · 三天随时顺路去',
        title: 'Oats Coffee 延南店',
        desc: '维也纳奶油拿铁与黄油司康神店，就在延南洞民宿附近，不强绑 Day 1。',
        img: './assets/images/d1-oats.webp',
        anchor: 'stop-oats',
        naver: 'https://map.naver.com/p/search/%EC%98%A4%EC%B8%A0%EC%BB%A4%ED%94%BC+%EC%97%B0%EB%82%A8%EC%A0%90',
      },
      {
        id: 'stop-ramyeon', phase: 'south', label: '🍜', variant: 'amber',
        coords: [37.55068, 126.92165],
        time: '机动点位 · 24 小时随时宵夜',
        title: 'CU 拉面图书馆 弘大店',
        desc: '220+ 种泡面墙 + 自动煮面机，距 GM / SCULPTOR / 国宝鉴仅步 3-5 分，人均 15-42 元。',
        img: './assets/images/d1-cu-ramyeon.webp',
        anchor: 'stop-ramyeon',
        naver: 'https://map.naver.com/p/search/CU+%ED%99%8D%EB%8C%80%EC%83%81%EC%83%81%EC%A0%90',
      },
      {
        id: 'stop-kyochon', phase: 'north', label: '🍗', variant: 'amber',
        coords: [37.56210, 126.92540],
        time: '机动点位 · 12:00-24:00 宵夜打包',
        title: '桥村炸鸡 延南店',
        desc: '就在弘大 3 号口回延南民宿正路上！蜂蜜/半半组合到店现炸打包，0 配送费且拎回屋还烫嘴酥脆。',
        img: './assets/images/d1-kyochon.webp',
        anchor: 'stop-kyochon',
        naver: 'https://map.naver.com/p/search/%EA%B5%90%EC%B4%8C%EC%B9%98%ED%82%A8+%EC%97%B0%EB%82%A8%EC%A0%90',
      },
    ];

    const markerById = new Map();
    const titleEl = d1Container.querySelector('[data-d1-title]');
    const metaEl = d1Container.querySelector('[data-d1-meta]');
    const ctaEl = d1Container.querySelector('[data-d1-cta]');

    function updateInspector(stop) {
      if (titleEl) titleEl.textContent = `${stop.time}｜${stop.title}`;
      if (metaEl) metaEl.textContent = stop.desc;
      if (ctaEl && stop.anchor) ctaEl.setAttribute('href', `#${stop.anchor}`);
    }

    D1_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'stop-gukbogam' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });

      m.on('click', () => updateInspector(stop));
      markerById.set(stop.id, { marker: m, stop });
    });

    // Subtle Hongik Univ. Station hub marker
    L.marker([37.55752, 126.92495], {
      icon: makePinIcon('地铁', 'metro', true),
      zIndexOffset: -50,
    })
      .addTo(map)
      .bindTooltip('弘大入口站（2号线 / AREX）', { direction: 'top', offset: [0, -14] });

    // Initial fit on core Hongdae + Yeonnam walking loop (keeps map super detailed!)
    const coreBounds = L.latLngBounds([
      [37.5488, 126.9188],
      [37.5659, 126.9306],
    ]);
    map.fitBounds(coreBounds, { padding: [26, 26] });

    const filterPills = Array.from(d1Container.querySelectorAll('.map-pill[data-filter]'));
    function applyD1Filter(phase) {
      filterPills.forEach((pill) => {
        const on = pill.dataset.filter === phase;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyMorning.setStyle({ opacity: phase === 'morning' ? 0.95 : phase === 'all' ? 0.45 : 0.14 });
      polySouth.setStyle({ opacity: phase === 'south' || phase === 'all' ? 0.92 : 0.18 });
      polyNorth.setStyle({ opacity: phase === 'north' || phase === 'all' ? 0.92 : 0.18 });
      polyOats.setStyle({ opacity: phase === 'north' || phase === 'all' ? 0.7 : 0.15 });

      const pts = [];
      markerById.forEach(({ marker, stop }) => {
        const active = phase === 'all' || stop.phase === phase;
        marker.setOpacity(active ? 1 : 0.3);
        if (active && !(phase === 'all' && stop.id === 'stop-fritz')) {
          pts.push(stop.coords);
        }
      });

      if (phase === 'morning') {
        map.flyToBounds(L.latLngBounds([[37.5400, 126.9220], [37.5595, 126.9525]]), { padding: [32, 32], duration: 0.7 });
        const fritz = markerById.get('stop-fritz');
        if (fritz) {
          updateInspector(fritz.stop);
          fritz.marker.openPopup();
        }
      } else if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 16, duration: 0.7 });
      }
    }

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => applyD1Filter(pill.dataset.filter));
    });

    // Allow shop cards below to focus & open popup on the real map
    document.querySelectorAll('[data-focus-stop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = markerById.get(btn.dataset.focusStop);
        if (!entry) return;
        d1Container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateInspector(entry.stop);
      });
    });

    // Fix Leaflet sizing when switching back to Day 1 tab
    document.querySelectorAll('.day-tab[data-day="1"]').forEach((tab) => {
      tab.addEventListener('click', () => setTimeout(() => map.invalidateSize(), 60));
    });
  }

  /* ========================================================================
     1B. DAY 1 EVENING NYE LOOP MAP: YEONNAM -> MAJANG-DONG -> DDP (index.html)
     ======================================================================== */
  const d1NyeContainer = document.querySelector('[data-d1-nye-leaflet]');
  if (d1NyeContainer) {
    const mapEl = d1NyeContainer.querySelector('#d1-nye-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.565, 126.985],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240]; // General Yeonnam-dong area (privacy-safe)
    const HONGIK = [37.55752, 126.92495];
    const WANGSIMNI = [37.56113, 127.03547];
    const MAJANG_NORTH = [37.57030, 127.04220];
    const DDP_PLAZA = [37.56707, 127.00990];
    const DOOTA = [37.56883, 127.00877];
    const EXIT14 = [37.56665, 127.00765];

    // Outbound Line 2 Hongdae -> Wangsimni -> Majang North Gate
    const ROUTE_OUT = [
      ORIGIN, HONGIK,
      [37.55513, 126.93689], // Sinchon
      [37.55673, 126.94589], // Ewha
      [37.55734, 126.95614], // Ahyeon
      [37.55970, 126.96367], // Chungjeongno
      [37.56323, 126.97484], // City Hall
      [37.56590, 126.98178], // Euljiro 1-ga
      [37.56630, 126.99100], // Euljiro 3-ga
      [37.56694, 126.99808], // Euljiro 4-ga
      [37.56514, 127.00790], // DDP Station
      [37.56597, 127.01782], // Sindang
      WANGSIMNI,
      [37.56610, 127.04297], // Majang Station (Line 5)
      MAJANG_NORTH,
    ];

    // Taxi 4 people Majang North Gate -> DDP / Doota (3.5 km, 8-12 min)
    const ROUTE_TAXI = [
      MAJANG_NORTH,
      [37.57060, 127.03300],
      [37.56980, 127.02200],
      [37.56920, 127.01400],
      DDP_PLAZA,
    ];

    const polyOut = L.polyline(ROUTE_OUT, { color: '#2d8a56', weight: 4, opacity: 0.85 }).addTo(map);
    const polyTaxi = L.polyline(ROUTE_TAXI, { color: '#c46246', weight: 4.5, dashArray: '8 6', opacity: 0.95 }).addTo(map);

    const NYE_EVENING_STOPS = [
      {
        id: 'nye-origin', group: 'all', label: '宿', variant: 'ink',
        coords: ORIGIN,
        time: '18:00 出发 · 01:20 返回',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '18:00 坐 2 号线赴马场洞北门吃韩牛；跨完年从 DDP 13/14 号口 2 号线 20 分钟直达回来。',
        anchor: 'stop-checkin',
      },
      {
        id: 'nye-northgate', group: 'majang', label: '北', variant: 'terra',
        coords: MAJANG_NORTH,
        time: '⑫ 18:40 抵达 · 认准北门与现代商街',
        title: '马场畜产品市场北门（마장축산물시장 북문）',
        desc: '从往十里打车 5 分钟直达北门；左侧即现代商街（肉朋友 1F + 와&우 2F），进门 50m 右侧即石信韩牛。',
        img: './assets/images/d1-majang-northgate.webp',
        anchor: 'stop-majang',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EC%B6%95%EC%82%B0%EB%AC%BC%EC%8B%9C%EC%9E%A5+%EB%B6%81%EB%AC%B8',
      },
      {
        id: 'nye-seokshin', group: 'majang', label: '石', variant: 'rose',
        coords: [37.56985, 127.04215],
        time: '首选 ① · 本地 4.7★ · 09:00-21:00',
        title: '石信韩牛（석신한우）',
        desc: '마장로35나길 9｜北门进 50m 右侧，主打熟成 1++ 韩牛，韩国本地实名高分王，买完步行 1 分上 2F 와&우。',
        img: './assets/images/d1-majang-seokshin.webp',
        anchor: 'shop-seokshin',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%84%9D%EC%8B%A0%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-gogifriend', group: 'majang', label: '肉', variant: 'cobalt',
        coords: [37.57060, 127.04250],
        time: '首选 ② · Naver 4.64★ · 现代商街 1F',
        title: '肉朋友（고기친구 · 대명）',
        desc: '마장로35길 76 현대상가 104호｜Naver 4.64★（310 评），买完直接上同一栋楼 2F 와&우 开烤。',
        img: './assets/images/d1-majang-gogifriend.webp',
        anchor: 'shop-gogifriend',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EA%B3%A0%EA%B8%B0%EC%B9%9C%EA%B5%AC',
      },
      {
        id: 'nye-wau', group: 'majang', label: '烤', variant: 'sage',
        coords: [37.57072, 127.04266],
        time: '2F 炭火代烤推荐 · 12:00-22:00',
        title: 'Wine & 牛（와&우 · 现代商街 2F）',
        desc: '就在肉朋友正楼上 2F！清吧风炭火代烤，干净明亮排烟好，最后点单 21:20。',
        anchor: 'majang-grill',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%99%80%EC%95%A4%EC%9A%B0',
      },
      {
        id: 'nye-gold88', group: 'majang', label: '88', variant: 'amber',
        coords: [37.56933, 127.04107],
        time: '备选 ③ · 4.5+★ · 09:00-20:30',
        title: '88 黄金韩牛（팔팔황금한우）',
        desc: '마장로37길 43, 1F｜Reddit 散客口碑第 1，主打 1++ No.9 现挑现切、绝不硬推。',
        img: './assets/images/d1-majang-gold88.webp',
        anchor: 'shop-gold88',
        naver: 'https://map.naver.com/p/search/%ED%8C%94%ED%8C%94%ED%99%A9%EA%B8%88%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-insaeng', group: 'majang', label: '人', variant: 'sage',
        coords: [37.56840, 127.03950],
        time: '备选 ④ · 4.4-4.5★ · 11:00-21:50',
        title: '人生韩牛（인생한우）',
        desc: '마장로31길 43, 2F｜西门外独立冷柜精肉餐厅，环境干净且营业更晚（最后点单 20:40）。',
        img: './assets/images/d1-majang-insaeng.webp',
        anchor: 'shop-insaeng',
        naver: 'https://map.naver.com/p/search/%EB%A7%88%EC%9E%A5%EB%8F%99+%EC%9D%B8%EC%83%9D%ED%95%9C%EC%9A%B0',
      },
      {
        id: 'nye-ddp', group: 'ddp', label: '⑬', variant: 'cobalt',
        coords: DDP_PLAZA,
        time: '⑬ 22:30 - 01:00 · 跨年主会场',
        title: '东大门 DDP 和谐广场（2027 First Light）',
        desc: '张基河 Live + 222m 外墙倒数 & 零点屋顶烟花 + 电音 After Party（免费免预约）。',
        img: './assets/images/nye-ddp.webp',
        anchor: 'stop-ddp',
        naver: 'https://map.naver.com/p/search/%EB%8F%99%EB%8C%80%EB%AC%B8%EB%94%94%EC%9E%90%EC%9D%B8%ED%94%8C%EB%9D%BC%EC%9E%90',
      },
      {
        id: 'nye-doota', group: 'ddp', label: '暖', variant: 'amber',
        coords: DOOTA,
        time: '21:00 - 22:15 取暖 & 洗手间',
        title: 'Doota Mall（营业至 24:00）',
        desc: '紧邻 DDP 西北侧！2F 星巴克 / 4F Twosome Place 喝热饮吹暖气，22:10 前在此上好厕所。',
        anchor: 'ddp-guide',
        naver: 'https://map.naver.com/p/search/%EB%91%90%ED%83%80%EB%AA%B0',
      },
      {
        id: 'nye-exit14', group: 'ddp', label: '14', variant: 'metro',
        coords: EXIT14,
        time: '00:35 - 01:20 · 散场避堵进站口',
        title: '东大门历史文化公园站 13 / 14 号口',
        desc: '避开极挤的 1 号口，步行 3 分钟绕至 13/14 号口进 2 号线，9 站约 20 分钟直达弘大！',
        anchor: 'ddp-guide',
        naver: 'https://map.naver.com/p/search/%EB%8F%99%EB%8C%80%EB%AC%B8%EC%97%AD%EC%82%AC%EB%AC%B8%ED%99%94%EA%B3%B5%EC%9B%90%EC%97%AD+14%EB%B2%88%EC%B6%9C%EA%B5%AC',
      },
    ];

    const nyeMarkerById = new Map();
    const nyeTitleEl = d1NyeContainer.querySelector('[data-d1nye-title]');
    const nyeMetaEl = d1NyeContainer.querySelector('[data-d1nye-meta]');
    const nyeCtaEl = d1NyeContainer.querySelector('[data-d1nye-cta]');

    function updateNyeInspector(stop) {
      if (nyeTitleEl) nyeTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (nyeMetaEl) nyeMetaEl.textContent = stop.desc;
      if (nyeCtaEl && stop.anchor) nyeCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    NYE_EVENING_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'nye-ddp' || stop.id === 'nye-seokshin' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateNyeInspector(stop));
      nyeMarkerById.set(stop.id, { marker: m, stop });
    });

    const fullEveningBounds = L.latLngBounds([ORIGIN, [37.5715, 127.0445], [37.5540, 126.9220]]);
    map.fitBounds(fullEveningBounds, { padding: [28, 28] });

    const nyePills = Array.from(d1NyeContainer.querySelectorAll('.map-pill[data-nyefilter]'));
    function applyNyeFilter(group) {
      nyePills.forEach((pill) => {
        const on = pill.dataset.nyefilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (group === 'all') {
        polyOut.setStyle({ opacity: 0.85 });
        polyTaxi.setStyle({ opacity: 0.95 });
        nyeMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(fullEveningBounds, { padding: [28, 28], duration: 0.7 });
        return;
      }

      const pts = [];
      nyeMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.35);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [44, 44], maxZoom: 17, duration: 0.7 });
      }
    }

    nyePills.forEach((pill) => {
      pill.addEventListener('click', () => applyNyeFilter(pill.dataset.nyefilter));
    });

    document.querySelectorAll('[data-focus-nye]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = nyeMarkerById.get(btn.dataset.focusNye);
        if (!entry) return;
        d1NyeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateNyeInspector(entry.stop);
      });
    });

    document.querySelectorAll('.day-tab[data-day="1"]').forEach((tab) => {
      tab.addEventListener('click', () => setTimeout(() => map.invalidateSize(), 60));
    });
  }

  /* ========================================================================
     2. NYE COUNTDOWN PANORAMIC SEOUL REAL MAP (nye.html)
     ======================================================================== */
  const nyeContainer = document.querySelector('[data-nye-leaflet]');
  if (nyeContainer) {
    const mapEl = nyeContainer.querySelector('#nye-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.546, 127.012],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240]; // General Yeonnam-dong area (privacy-safe)
    const HONGIK = [37.55752, 126.92495];

    // Real Seoul Line 2 station-by-station coordinates (inner circle Hongik -> Jamsil)
    const LINE2_TO_EULJIRO = [
      ORIGIN, HONGIK,
      [37.55513, 126.93689], // Sinchon
      [37.55673, 126.94589], // Ewha
      [37.55734, 126.95614], // Ahyeon
      [37.55970, 126.96367], // Chungjeongno
      [37.56323, 126.97484], // City Hall
      [37.56590, 126.98178], // Euljiro 1-ga
    ];

    const LINE2_TO_DDP = [
      ...LINE2_TO_EULJIRO,
      [37.56630, 126.99100], // Euljiro 3-ga
      [37.56694, 126.99808], // Euljiro 4-ga
      [37.56514, 127.00790], // DDP Station
      [37.56707, 127.00990], // DDP Plaza
    ];

    const LINE2_TO_LOTTE = [
      ...LINE2_TO_DDP.slice(0, -1),
      [37.56597, 127.01782], // Sindang
      [37.56113, 127.03547], // Wangsimni
      [37.54718, 127.04737], // Ttukseom
      [37.54541, 127.05359], // Seongsu
      [37.54038, 127.06923], // Konkuk Univ.
      [37.53514, 127.09467], // Gangbyeon
      [37.52073, 127.10379], // Jamsillaru
      [37.51275, 127.09734], // Jamsil Station
      [37.51255, 127.10268], // Lotte World Tower
    ];

    const ROUTE_MYEONGDONG = [...LINE2_TO_EULJIRO, [37.56098, 126.98115]];
    const ROUTE_BOSINGAK = [...LINE2_TO_EULJIRO, [37.56985, 126.98361]];
    const ROUTE_HANRIVER = [
      [37.56237, 126.92218], [37.55993, 126.92381], [37.56066, 126.92444],
      [37.55862, 126.92683], [37.55502, 126.9364], [37.55238, 126.93303],
      [37.54575, 126.93067], [37.53197, 126.92166], [37.5289, 126.92987],
      [37.52052, 126.9407], [37.52402, 126.93873], [37.52588, 126.93842],
    ];
    const ROUTE_YEONNAM = [ORIGIN, [37.56020, 126.92380], [37.55620, 126.92340]];

    const NYE_PLANS = [
      {
        id: 'lotte', label: '1', variant: 'terra',
        coords: [37.512554, 127.102679],
        route: LINE2_TO_LOTTE, color: '#2d8a56', dash: null,
        time: '① 备选烟花之王 · 2 号线直达 20 站（约 40 分）',
        title: '蚕室 · 乐天世界塔跨年烟花',
        desc: '10 周年历代最大 28,000 发烟花 + 激光秀 + 圣诞集市；含步行单程约 55-60 分钟。',
        img: './assets/images/nye-lotte.webp',
        anchor: 'plan-lotte',
        naver: 'https://map.naver.com/p/search/%EB%A1%AF%EB%8D%B0%EC%9B%94%EB%93%9C%ED%83%80%EC%9B%8C',
      },
      {
        id: 'ddp', label: '2', variant: 'sage',
        coords: [37.567069, 127.009899],
        route: LINE2_TO_DDP, color: '#2d8a56', dash: null,
        time: '✅ 已选方案 · 2 号线直达 9 站（约 20 分）',
        title: '东大门 · DDP 灯光秀 & 跨年派对',
        desc: '2027 First Light：张基河 Live + 222m 外墙倒数 & 零点屋顶烟花 + 电音 After Party；先吃马场洞 1++ 韩牛再打车 10 分钟直达。',
        img: './assets/images/nye-ddp.webp',
        anchor: 'plan-ddp',
        naver: 'https://map.naver.com/p/search/%EB%8F%99%EB%8C%80%EB%AC%B8%EB%94%94%EC%9E%90%EC%9D%B8%ED%94%8C%EB%9D%BC%EC%9E%90',
      },
      {
        id: 'myeongdong', label: '3', variant: 'rose',
        coords: [37.560982, 126.981152],
        route: ROUTE_MYEONGDONG, color: '#2d8a56', dash: null,
        time: '③ 时代广场感 · 2 号线直达 6 站（约 14 分）',
        title: '明洞广场 · 新世界百货大屏倒数',
        desc: '新世界本馆超大 LED 屏 3D 灯光倒数 + 明洞夜市，含步行单程约 30-35 分钟。',
        img: './assets/images/nye-myeongdong.webp',
        anchor: 'plan-myeongdong',
        naver: 'https://map.naver.com/p/search/%EC%8B%A0%EC%84%B8%EA%B3%84%EB%B0%B1%ED%99%94%EC%A0%90+%EB%B3%B8%EC%A0%90',
      },
      {
        id: 'bosingak', label: '4', variant: 'amber',
        coords: [37.569852, 126.983610],
        route: ROUTE_BOSINGAK, color: '#2d8a56', dash: null,
        time: '④ 传统敲钟 · 2 号线 6 站 + 北步 9 分',
        title: '钟路 · 普信阁除夕敲钟',
        desc: '1953 年延续至今 33 响古钟仪式；注意 1 号线钟阁站甩站，往返走乙支路入口站。',
        img: './assets/images/nye-bosingak.webp',
        anchor: 'plan-bosingak',
        naver: 'https://map.naver.com/p/search/%EB%B3%B4%EC%8B%A0%EA%B0%81',
      },
      {
        id: 'hanriver', label: '5', variant: 'cobalt',
        coords: [37.525881, 126.938415],
        route: ROUTE_HANRIVER, color: '#315675', dash: '8 6',
        time: '⑤ 温暖浪漫 · 4 人打车 15-18 分钟',
        title: '汝矣岛 · 汉江跨年游船',
        desc: '过西江大桥直达 1 号码头，暖和船舱赏夜景南山塔与烟花，需提前抢专场票。',
        img: './assets/images/nye-hanriver.webp',
        anchor: 'plan-hanriver',
        naver: 'https://map.naver.com/p/search/%EC%9D%B4%EB%9E%9C%EB%93%9C%ED%81%AC%EB%A3%A8%EC%A6%88',
      },
      {
        id: 'yeonnam', label: '6', variant: 'sage',
        coords: [37.56020, 126.92380],
        route: ROUTE_YEONNAM, color: '#c46246', dash: '5 5',
        time: '⑥ 最护体 · 纯步行 5-12 分钟',
        title: '弘大 / 延南洞 · 本地躺平跨年',
        desc: '零地铁换乘，吃烤肉韩牛 + 延南小酒馆干杯 + 弘大街头倒数，随时走回民宿。',
        img: './assets/images/nye-yeonnam.webp',
        anchor: 'plan-yeonnam',
        naver: 'https://map.naver.com/p/search/%EC%97%B0%EB%82%A8%EB%8F%99+%EA%B2%BD%EC%9D%98%EC%84%A0%EC%88%B2%EA%B8%B8',
      },
    ];

    // Origin marker
    L.marker(ORIGIN, { icon: makePinIcon('宿', 'ink', false), zIndexOffset: 300 })
      .addTo(map)
      .bindPopup(popupHtml({
        time: '出发起点 · 延南洞',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '步行 8-11 分钟到弘大入口站 3 号口，2 号线可零换乘直达前 4 大跨年地标。',
      }), { maxWidth: 250, className: 'lf-editorial-popup' });

    const planPolys = new Map();
    const planMarkers = new Map();
    const pills = Array.from(nyeContainer.querySelectorAll('.map-pill[data-plan]'));
    const titleEl = nyeContainer.querySelector('[data-inspector-title]');
    const metaEl = nyeContainer.querySelector('[data-inspector-meta]');
    const ctaEl = nyeContainer.querySelector('[data-inspector-cta]');

    NYE_PLANS.forEach((p) => {
      const poly = L.polyline(p.route, {
        color: p.color,
        weight: 4,
        dashArray: p.dash,
        opacity: 0.22,
      }).addTo(map);
      planPolys.set(p.id, poly);

      const m = L.marker(p.coords, { icon: makePinIcon(p.label, p.variant, false) })
        .addTo(map)
        .bindPopup(popupHtml(p), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => selectNyePlan(p.id, false));
      planMarkers.set(p.id, { marker: m, plan: p });
    });

    const allSeoulBounds = L.latLngBounds([ORIGIN, [37.5105, 127.1060], [37.5715, 127.0150]]);

    function selectNyePlan(planId, shouldFly = true) {
      pills.forEach((pill) => {
        const on = pill.dataset.plan === planId;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      if (planId === 'all') {
        planPolys.forEach((poly) => poly.setStyle({ opacity: 0.55, weight: 3.5 }));
        planMarkers.forEach(({ marker }) => marker.setOpacity(1));
        map.closePopup();
        if (shouldFly) map.flyToBounds(allSeoulBounds, { padding: [34, 34], duration: 0.7 });
        if (titleEl) titleEl.textContent = '🗺️ 首尔 6 大跨年点位全城总览';
        if (metaEl) metaEl.textContent = '绿色实线为 2 号线直达路径，点击任意编号气泡或上方按钮即可缩放查看该路线。';
        if (ctaEl) ctaEl.setAttribute('href', '#sec-plans');
        return;
      }

      planPolys.forEach((poly, id) => {
        poly.setStyle({
          opacity: id === planId ? 0.95 : 0.14,
          weight: id === planId ? 5 : 3,
        });
        if (id === planId) poly.bringToFront();
      });

      planMarkers.forEach(({ marker }, id) => {
        marker.setOpacity(id === planId ? 1 : 0.42);
      });

      const entry = planMarkers.get(planId);
      if (entry) {
        if (titleEl) titleEl.textContent = `${entry.plan.title}（${entry.plan.time}）`;
        if (metaEl) metaEl.textContent = entry.plan.desc;
        if (ctaEl) ctaEl.setAttribute('href', `#${entry.plan.anchor}`);
        if (shouldFly) {
          const bounds = L.latLngBounds(entry.plan.route);
          map.flyToBounds(bounds, { padding: [40, 40], maxZoom: 15, duration: 0.7 });
          setTimeout(() => entry.marker.openPopup(), 450);
        }
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => selectNyePlan(pill.dataset.plan, true));
    });

    // Default: show all Seoul bounds with chosen DDP plan highlighted cleanly
    map.fitBounds(allSeoulBounds, { padding: [32, 32] });
    selectNyePlan('ddp', false);
  }

  /* ========================================================================
     3. DAY 2 FULL-CITY ROUTE MAP: ANGUK -> PALACE -> TOSOKCHON -> SEONGSU -> EULJIRO / LIGHTS
     ======================================================================== */
  const d2CityContainer = document.querySelector('[data-d2-city-leaflet]');
  if (d2CityContainer) {
    const mapEl = d2CityContainer.querySelector('#d2-city-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.562, 126.995],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    const ORIGIN = [37.56230, 126.92240]; // General Yeonnam-dong area (privacy-safe)
    const HONGIK = [37.55752, 126.92495];
    const LONDON_BAGEL = [37.57925, 126.98620];
    const GYEONGBOK = [37.57960, 126.97700];
    const TOSOKCHON = [37.57860, 126.96980];
    const SEONGSU_CORE = [37.54250, 127.05580];
    const SEONGSU_STN = [37.54444, 127.05611];
    const NEUNGDONG_EULJIRO = [37.56630, 126.98880];
    const CHEONGGYECHEON = [37.56910, 126.98380];
    const SHINSEGAE_MD = [37.56090, 126.98100];

    // Morning: Yeonnam taxi -> London Bagel Anguk -> Gyeongbokgung -> Tosokchon
    const ROUTE_D2_TAXI_AM = [
      ORIGIN,
      [37.5680, 126.9520],
      [37.5758, 126.9740],
      LONDON_BAGEL,
    ];
    const ROUTE_D2_WALK_AM = [
      LONDON_BAGEL,
      [37.5793, 126.9798], // Gyeongbokgung East Gate (Geonchunmun)
      GYEONGBOK,
      [37.5787, 126.9735], // Gyeongbokgung West Gate (Yeongchumun)
      TOSOKCHON,
    ];
    // Midday taxi: Tosokchon -> Seongsu Yeonmujang-gil (~25 min)
    const ROUTE_D2_TAXI_PM = [
      TOSOKCHON,
      [37.5745, 126.9960],
      [37.5640, 127.0260],
      [37.5515, 127.0430],
      SEONGSU_CORE,
    ];
    // Evening Line 2: Seongsu -> Euljiro 3-ga -> Cheonggyecheon -> Shinsegae -> Line 2 Hongdae
    const ROUTE_D2_LINE2 = [
      SEONGSU_STN,
      [37.54718, 127.04737], // Ttukseom
      [37.56113, 127.03547], // Wangsimni
      [37.56597, 127.01782], // Sindang
      [37.56514, 127.00790], // DDP
      [37.56694, 126.99808], // Euljiro 4-ga
      [37.56620, 126.99100], // Euljiro 3-ga
      NEUNGDONG_EULJIRO,
    ];
    const ROUTE_D2_WALK_PM = [
      NEUNGDONG_EULJIRO,
      CHEONGGYECHEON,
      [37.5688, 126.9795],
      [37.5658, 126.9818], // Euljiro 1-ga
      SHINSEGAE_MD,
    ];
    const ROUTE_D2_HOME = [
      [37.56590, 126.98178], // Euljiro 1-ga
      [37.56323, 126.97484], // City Hall
      [37.55970, 126.96367], // Chungjeongno
      [37.55734, 126.95614], // Ahyeon
      [37.55673, 126.94589], // Ewha
      [37.55513, 126.93689], // Sinchon
      HONGIK,
      ORIGIN,
    ];

    const polyTaxiAm = L.polyline(ROUTE_D2_TAXI_AM, { color: '#315675', weight: 3.5, dashArray: '7 6', opacity: 0.72 }).addTo(map);
    const polyWalkAm = L.polyline(ROUTE_D2_WALK_AM, { color: '#c46246', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyTaxiPm = L.polyline(ROUTE_D2_TAXI_PM, { color: '#9c6416', weight: 3.5, dashArray: '7 6', opacity: 0.78 }).addTo(map);
    const polyLine2 = L.polyline(ROUTE_D2_LINE2, { color: '#2d8a56', weight: 4, opacity: 0.88 }).addTo(map);
    const polyWalkPm = L.polyline(ROUTE_D2_WALK_PM, { color: '#9d435a', weight: 4.5, opacity: 0.95 }).addTo(map);
    const polyHome = L.polyline(ROUTE_D2_HOME, { color: '#2d8a56', weight: 3.5, dashArray: '5 6', opacity: 0.65 }).addTo(map);

    const D2_CITY_STOPS = [
      {
        id: 'd2-origin', group: 'all', label: '宿', variant: 'ink',
        coords: ORIGIN,
        time: '09:15 出发 · 21:30 返回',
        title: '延南洞民宿片区（弘大 3 号口）',
        desc: '09:15 4 人打车 18 分钟直达安国伦敦贝果；晚间从乙支路入口坐 2 号线 12 分钟直回。',
      },
      {
        id: 'd2-bagel', group: 'morning', label: '1', variant: 'terra',
        coords: LONDON_BAGEL,
        time: '① 09:30 - 10:25 · 元旦早饭',
        title: 'London Bagel Museum 安国店（런던베이글뮤지엄）',
        desc: '북촌로4길 20｜1/1 正常营业（07:30-19:00）。08:58 蹲 CatchTable 远程取号，必吃葱香碱水/土豆芝士贝果 + 松露蘑菇汤。',
        img: './assets/images/d2-london-bagel.webp',
        anchor: 'stop-d2-bagel',
        naver: 'https://map.naver.com/p/search/%EB%9F%B0%EB%8D%98%EB%B2%A0%EC%9D%B4%EA%B8%80%EB%AE%A4%EC%A7%80%EC%97%84+%EC%95%88%EA%B5%AD',
      },
      {
        id: 'd2-palace', group: 'morning', label: '2', variant: 'cobalt',
        coords: GYEONGBOK,
        time: '② 10:30 - 11:40 · 东门进西门出',
        title: '景福宫（경복궁）',
        desc: '사직로 161｜从安国步 5 分经东门（建春门）入宫，游勤政殿与庆会楼拍冬日红墙，西门（迎秋门）出零折返。',
        img: './assets/images/d2-gyeongbokgung.webp',
        anchor: 'stop-d2-palace',
        naver: 'https://map.naver.com/p/search/%EA%B2%BD%EB%B3%B5%EA%B6%81',
      },
      {
        id: 'd2-tosokchon', group: 'morning', label: '3', variant: 'rose',
        coords: TOSOKCHON,
        time: '③ 11:45 - 12:45 · Day 2 午饭',
        title: '土俗村参鸡汤（토속촌삼계탕）',
        desc: '자하문로5길 5｜景福宫西门步 6 分即达，抢在 12:30 高峰前喝热参鸡汤配人参酒 + 海鲜葱饼；饭后直打车去圣水。',
        img: './assets/images/d2-tosokchon.webp',
        anchor: 'stop-d2-tosokchon',
        naver: 'https://map.naver.com/p/search/%ED%86%A0%EC%86%8D%EC%B4%8C%EC%82%BC%EA%B3%84%ED%83%95',
      },
      {
        id: 'd2-seongsu-hub', group: 'seongsu', label: '圣', variant: 'amber',
        coords: SEONGSU_CORE,
        time: '④-⑨ 13:20 - 18:45 · 圣水练武场路一线',
        title: '圣水洞练武场路 600 米逛吃圈',
        desc: 'Tamburins / Marithé / EMIS -> 经典海礼咖啡 -> Olive Young N -> Rockfish & Stand Oil -> Musinsa / EQL / SATUR -> HAUS NOWHERE（详见下方微距图）。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'phase-d2-seongsu',
        naver: 'https://map.naver.com/p/search/%EC%84%B1%EC%88%98+%EC%97%B0%EB%AC%B4%EC%9E%A5%EA%B8%B8',
      },
      {
        id: 'd2-neungdong', group: 'evening', label: '10', variant: 'sage',
        coords: NEUNGDONG_EULJIRO,
        time: '⑩ 19:05 - 20:05 · Day 2 晚饭',
        title: '陵洞水芹菜 乙支路店（능동미나리 을지로점）',
        desc: '을지로 120｜圣水 2 号线 12 分直达乙支路三街 10 号口门口！1/1 写字楼放假排队少，必吃水芹菜生牛肉拌饭、韩牛汤饭 + 限定炭烤牛肉。',
        img: './assets/images/d2-neungdong.webp',
        anchor: 'stop-d2-neungdong',
        naver: 'https://map.naver.com/p/search/%EB%8A%A5%EB%8F%99%EB%AF%B8%EB%82%98%EB%A6%AC+%EC%9D%84%EC%A7%80%EB%A1%9C%EC%A0%90',
      },
      {
        id: 'd2-cheonggye', group: 'evening', label: '灯', variant: 'amber',
        coords: CHEONGGYECHEON,
        time: '⑪a 20:15 - 20:45 · 1 月冬季限定',
        title: '清溪川首尔冬季灯笼节（청계천 빛초롱축제）',
        desc: '从陵洞水芹菜乙支路店步 5 分钟即达清溪川，沿水岸赏传统花灯与光影装置一路向西消食。',
        img: './assets/images/d2-winter-lights.webp',
        anchor: 'stop-d2-lights',
        naver: 'https://map.naver.com/p/search/%EC%B2%AD%EA%B3%84%EC%B2%9C',
      },
      {
        id: 'd2-shinsegae', group: 'evening', label: '11', variant: 'rose',
        coords: SHINSEGAE_MD,
        time: '⑪b 20:50 - 21:15 · 冬季 3D 巨幕',
        title: '明洞新世界百货本馆 3D 圣诞灯光秀',
        desc: '1 月每晚 17:00-24:00 持续亮灯！最佳机位在马路斜对面首尔中央邮局一侧，拍完到乙支路入口 2 号线 12 分回弘大。',
        img: './assets/images/nye-myeongdong.webp',
        anchor: 'stop-d2-lights',
        naver: 'https://map.naver.com/p/search/%EC%8B%A0%EC%84%B8%EA%B3%84%EB%B0%B1%ED%99%94%EC%A0%90+%EB%B3%B8%EC%A0%90',
      },
    ];

    const cityMarkerById = new Map();
    const cityTitleEl = d2CityContainer.querySelector('[data-d2city-title]');
    const cityMetaEl = d2CityContainer.querySelector('[data-d2city-meta]');
    const cityCtaEl = d2CityContainer.querySelector('[data-d2city-cta]');

    function updateD2CityInspector(stop) {
      if (cityTitleEl) cityTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (cityMetaEl) cityMetaEl.textContent = stop.desc;
      if (cityCtaEl && stop.anchor) cityCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    D2_CITY_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'd2-tosokchon' || stop.id === 'd2-neungdong' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateD2CityInspector(stop));
      cityMarkerById.set(stop.id, { marker: m, stop });
    });

    const fullD2Bounds = L.latLngBounds([ORIGIN, [37.5825, 127.0630], [37.5380, 126.9200]]);
    map.fitBounds(fullD2Bounds, { padding: [26, 26] });

    const d2CityPills = Array.from(d2CityContainer.querySelectorAll('.map-pill[data-d2filter]'));
    function applyD2CityFilter(group) {
      d2CityPills.forEach((pill) => {
        const on = pill.dataset.d2filter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyTaxiAm.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.75 : 0.14 });
      polyWalkAm.setStyle({ opacity: group === 'all' || group === 'morning' ? 0.95 : 0.16 });
      polyTaxiPm.setStyle({ opacity: group === 'all' || group === 'seongsu' ? 0.78 : 0.14 });
      polyLine2.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.88 : 0.16 });
      polyWalkPm.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.95 : 0.16 });
      polyHome.setStyle({ opacity: group === 'all' || group === 'evening' ? 0.65 : 0.12 });

      if (group === 'all') {
        cityMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(fullD2Bounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      cityMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.3);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 15, duration: 0.7 });
      }
    }

    d2CityPills.forEach((pill) => {
      pill.addEventListener('click', () => applyD2CityFilter(pill.dataset.d2filter));
    });

    document.querySelectorAll('[data-focus-d2]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = cityMarkerById.get(btn.dataset.focusD2);
        if (!entry) return;
        d2CityContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 16, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateD2CityInspector(entry.stop);
      });
    });

    let d2CityFitted = false;
    document.querySelectorAll('.day-tab[data-day="2"]').forEach((tab) => {
      tab.addEventListener('click', () => {
        setTimeout(() => {
          map.invalidateSize();
          if (!d2CityFitted) {
            map.fitBounds(fullD2Bounds, { padding: [26, 26] });
            d2CityFitted = true;
          }
        }, 70);
      });
    });
  }

  /* ========================================================================
     4. DAY 2 SEONGSU YEONMUJANG-GIL STREET-LEVEL MICRO MAP (index.html)
     ======================================================================== */
  const d2SeongsuContainer = document.querySelector('[data-d2-seongsu-leaflet]');
  if (d2SeongsuContainer) {
    const mapEl = d2SeongsuContainer.querySelector('#d2-seongsu-leaflet-map');
    const map = L.map(mapEl, {
      center: [37.5422, 127.0558],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    addWarmBaseLayer(map);

    // Real West -> East Yeonmujang-gil + Seongsui-ro walking path
    const SS_WEST_PATH = [
      [37.54338, 127.05170], // Marithé (연무장길 20)
      [37.54355, 127.05255], // Tamburins (연무장5길 8)
      [37.54345, 127.05315], // EMIS (연무장길 29-17)
      [37.54308, 127.05310], // Classic Haerye Coffee (연무장길 28-20)
      [37.54295, 127.05425], // Olive Young N (연무장7길 13)
    ];

    const SS_EAST_PATH = [
      [37.54295, 127.05425], // Olive Young N
      [37.54279, 127.05385], // Rockfish 3F (연무장길 40)
      [37.54238, 127.05545], // Stand Oil (연무장11길 19)
      [37.54215, 127.05632], // Musinsa @Daelim Changgo (성수이로 74)
      [37.54215, 127.05925], // EQL GROVE (연무장15길 11)
      [37.54153, 127.05886], // Musinsa Standard (연무장길 83)
      [37.54135, 127.05995], // SATUR (연무장17길 6)
      [37.53960, 127.05950], // HAUS NOWHERE SEOUL (뚝섬로 433)
    ];

    const SS_TO_METRO = [
      [37.53960, 127.05950],
      [37.54180, 127.05640],
      [37.54444, 127.05611], // Seongsu Station Exit 3
    ];

    const polySsWest = L.polyline(SS_WEST_PATH, { color: '#c46246', weight: 4.5, opacity: 0.94 }).addTo(map);
    const polySsEast = L.polyline(SS_EAST_PATH, { color: '#315675', weight: 4.5, opacity: 0.94 }).addTo(map);
    const polySsMetro = L.polyline(SS_TO_METRO, { color: '#2d8a56', weight: 3.5, dashArray: '6 6', opacity: 0.8 }).addTo(map);

    const SEONGSU_STOPS = [
      {
        id: 'ss-west', group: 'west', label: '4', variant: 'terra',
        coords: [37.54338, 127.05225],
        time: '④ 13:25 - 14:15 · 西段三连起点',
        title: 'Tamburins · Marithé · EMIS',
        desc: '연무장5길 8 / 연무장길 20 / 29-17｜香氛护手霜、法式复古卫衣与爆款棒球帽全在 80 米内连逛。',
        img: './assets/images/d2-seongsu-west.webp',
        anchor: 'stop-d2-ss-west',
        naver: 'https://map.naver.com/p/search/%ED%83%AC%EB%B2%84%EB%A6%B0%EC%A6%88+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-haerye', group: 'west', label: '5', variant: 'amber',
        coords: [37.54308, 127.05310],
        time: '⑤ 14:15 - 14:50 · 蓝丝带咖啡甜品',
        title: '经典海礼咖啡 Classic Haerye Coffee',
        desc: '연무장길 28-20（11:30-22:00）｜EMIS 正对面红砖屋！必点海礼拿铁、蓝丝带手冲 + 招牌吉拿甜甜圈（Churronut）。',
        img: './assets/images/d2-haerye.webp',
        anchor: 'stop-d2-haerye',
        naver: 'https://map.naver.com/p/search/%ED%81%B4%EB%9E%98%EC%8B%9D%ED%95%B4%EB%A1%80%EC%BB%A4%ED%94%BC+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-oyn', group: 'west', label: '6', variant: 'sage',
        coords: [37.54295, 127.05425],
        time: '⑥ 14:55 - 15:50 · 5 层美妆旗舰',
        title: 'Olive Young N 圣水（올리브영N 성수）',
        desc: '연무장7길 13（10:00-22:00）｜海礼走 2 分即达，全韩最大 5 层概念旗舰，护肤彩妆与伴手礼一站扫完现场退税。',
        img: './assets/images/d2-oyn.webp',
        anchor: 'stop-d2-oyn',
        naver: 'https://map.naver.com/p/search/%EC%98%AC%EB%A6%AC%EB%B8%8C%EC%98%81N+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-rockfish', group: 'east', label: '7', variant: 'rose',
        coords: [37.54279, 127.05385],
        time: '⑦a 15:55 - 16:20 · 3 层鞋帽旗舰',
        title: 'Rockfish Weatherwear 圣水 3F',
        desc: '연무장길 40（11:30-20:00）｜保暖雪地靴、玛丽珍鞋、冬日围巾手套 350-650 元高性价比好买。',
        img: './assets/images/d2-rockfish-standoil.webp',
        anchor: 'stop-d2-rockfish',
        naver: 'https://map.naver.com/p/search/%EB%9D%BD%ED%94%BC%EC%89%AC%EC%9B%A8%EB%8D%94%EC%9B%A8%EC%96%B4+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-standoil', group: 'east', label: '包', variant: 'rose',
        coords: [37.54238, 127.05545],
        time: '⑦b 16:20 - 16:40 · 爆款腋下包',
        title: 'Stand Oil 圣水旗舰店（스탠드오일）',
        desc: '연무장11길 19（11:00-20:00）｜350-600 元纯素皮高颜值腋下包与托特包，圣水店款式最全。',
        img: './assets/images/d2-rockfish-standoil.webp',
        anchor: 'stop-d2-rockfish',
        naver: 'https://map.naver.com/p/search/%EC%8A%A4%ED%83%A0%EB%93%9C%EC%98%A4%EC%9D%BC+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-musinsa', group: 'east', label: '8', variant: 'cobalt',
        coords: [37.54215, 127.05632],
        time: '⑧a 16:45 - 17:25 · 已锁必去大仓库',
        title: 'Musinsa Store 圣水 @大林仓库',
        desc: '성수이로 74（11:00-22:00）｜红砖仓库巨型潮牌买手店，主力价位 200-650 元，男女通吃现场退税。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/%EB%AC%B4%EC%8B%A0%EC%82%AC+%EC%8A%A4%ED%86%A0%EC%96%B4+%EC%84%B1%EC%88%98+%EB%8C%80%EB%A6%BC%EC%B0%BD%EA%B3%A0',
      },
      {
        id: 'ss-eql', group: 'east', label: 'E', variant: 'cobalt',
        coords: [37.54215, 127.05925],
        time: '⑧b 17:25 - 17:45 · 先锋买手百货',
        title: 'EQL GROVE 圣水（이큐엘）',
        desc: '연무장15길 11｜超高审美韩国独立设计师集合百货，1 月初正好逛秋冬折扣区与 300-700 元卫衣配饰。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/EQL+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-std-satur', group: 'east', label: 'S', variant: 'cobalt',
        coords: [37.54145, 127.05935],
        time: '⑧c 17:45 - 18:05 · 基础款 & 针织',
        title: 'Musinsa Standard & SATUR House 圣水',
        desc: '연무장길 83 / 연무장17길 6｜150-450 元神级剪裁基础款 + 韩剧松弛感针织卫衣，两家相隔 1 分钟。',
        img: './assets/images/d2-musinsa-eql.webp',
        anchor: 'stop-d2-musinsa',
        naver: 'https://map.naver.com/p/search/%EB%AC%B4%EC%8B%A0%EC%82%AC+%EC%8A%A4%ED%83%A0%EB%8B%A4%EB%93%9C+%EC%84%B1%EC%88%98',
      },
      {
        id: 'ss-haus', group: 'east', label: '9', variant: 'ink',
        coords: [37.53960, 127.05950],
        time: '⑨ 18:10 - 18:45 · 1-4F 艺术空间',
        title: 'HAUS NOWHERE SEOUL（하우스 노웨어 서울）',
        desc: '뚝섬로 433（11:00-21:00）｜震撼混凝土未来感装置总部，逛 1-4F 艺术与品牌空间，随后步 8 分去圣水站坐 2 号线吃晚饭。',
        img: './assets/images/d2-haus-nowhere.webp',
        anchor: 'stop-d2-haus',
        naver: 'https://map.naver.com/p/search/%ED%95%98%EC%9A%B0%EC%8A%A4+%EB%85%B8%EC%9B%A8%EC%96%B4+%EC%84%9C%EC%9A%B8',
      },
    ];

    const ssMarkerById = new Map();
    const ssTitleEl = d2SeongsuContainer.querySelector('[data-d2ss-title]');
    const ssMetaEl = d2SeongsuContainer.querySelector('[data-d2ss-meta]');
    const ssCtaEl = d2SeongsuContainer.querySelector('[data-d2ss-cta]');

    function updateSsInspector(stop) {
      if (ssTitleEl) ssTitleEl.textContent = `${stop.time}｜${stop.title}`;
      if (ssMetaEl) ssMetaEl.textContent = stop.desc;
      if (ssCtaEl && stop.anchor) ssCtaEl.setAttribute('href', `#${stop.anchor}`);
    }

    SEONGSU_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'ss-haerye' || stop.id === 'ss-musinsa' ? 200 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });
      m.on('click', () => updateSsInspector(stop));
      ssMarkerById.set(stop.id, { marker: m, stop });
    });

    // Seongsu Station 3/4 Exit hub marker
    L.marker([37.54444, 127.05611], {
      icon: makePinIcon('圣水站', 'metro', true),
      zIndexOffset: -50,
    })
      .addTo(map)
      .bindTooltip('圣水站 3/4 号口（2 号线 12 分直达乙支路三街）', { direction: 'top', offset: [0, -14] });

    const ssFullBounds = L.latLngBounds([[37.5390, 127.0510], [37.5449, 127.0608]]);
    map.fitBounds(ssFullBounds, { padding: [26, 26] });

    const ssPills = Array.from(d2SeongsuContainer.querySelectorAll('.map-pill[data-ssfilter]'));
    function applySsFilter(group) {
      ssPills.forEach((pill) => {
        const on = pill.dataset.ssfilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polySsWest.setStyle({ opacity: group === 'all' || group === 'west' ? 0.94 : 0.18 });
      polySsEast.setStyle({ opacity: group === 'all' || group === 'east' ? 0.94 : 0.18 });
      polySsMetro.setStyle({ opacity: group === 'all' || group === 'east' ? 0.8 : 0.18 });

      if (group === 'all') {
        ssMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(ssFullBounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      ssMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.3);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [42, 42], maxZoom: 17, duration: 0.7 });
      }
    }

    ssPills.forEach((pill) => {
      pill.addEventListener('click', () => applySsFilter(pill.dataset.ssfilter));
    });

    document.querySelectorAll('[data-focus-ss]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = ssMarkerById.get(btn.dataset.focusSs);
        if (!entry) return;
        d2SeongsuContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateSsInspector(entry.stop);
      });
    });

    let d2SeongsuFitted = false;
    document.querySelectorAll('.day-tab[data-day="2"]').forEach((tab) => {
      tab.addEventListener('click', () => {
        setTimeout(() => {
          map.invalidateSize();
          if (!d2SeongsuFitted) {
            map.fitBounds(ssFullBounds, { padding: [26, 26] });
            d2SeongsuFitted = true;
          }
        }, 70);
      });
    });
  }

  /* =========================================================================
     MAP 6: Hongdae & Yeonnam Bars Nightlife Interactive Map (bars.html)
     ========================================================================= */
  const barsContainer = document.querySelector('[data-bars-leaflet]');
  if (barsContainer) {
    const map = L.map('bars-leaflet-map', {
      scrollWheelZoom: false,
      attributionControl: true,
    });

    addWarmBaseLayer(map);

    // Golden nightlife route: Thursday Party -> BOXX -> CU Ramyeon Library (30 sec!)
    const ROUTE_GOLDEN = [
      [37.55195, 126.92245], // Thursday Party
      [37.55052, 126.92145], // BOXX
      [37.55068, 126.92165], // CU Ramyeon
    ];
    // 17-gil Club Hopping strip: Club B1 -> Club FF -> Purple
    const ROUTE_17GIL = [
      [37.55018, 126.92220], // Club B1
      [37.55045, 126.92255], // Club FF
      [37.55078, 126.92295], // Purple
    ];

    const polyGolden = L.polyline(ROUTE_GOLDEN, { color: '#9d435a', weight: 3.5, dashArray: '6 5', opacity: 0.88 }).addTo(map);
    const poly17gil = L.polyline(ROUTE_17GIL, { color: '#c46246', weight: 3.5, opacity: 0.86 }).addTo(map);

    const BAR_STOPS = [
      {
        id: 'bar-boxx', group: 'club', label: '1', variant: 'rose',
        coords: [37.55052, 126.92145],
        time: '① 顶流蹦迪 · 每日 22:00-08:00',
        title: 'BOXX（Box Seoul / 박스 서울）',
        desc: '小红书弘大第一梯队 Hip-hop & R&B 大场！잔다리로 16 B1，出门步 30 秒就是 CU 拉面图书馆醒酒。',
        img: './assets/images/bar-boxx.webp',
        anchor: 'bar-boxx',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%EB%B0%95%EC%8A%A4',
      },
      {
        id: 'bar-b1', group: 'club', label: '2', variant: 'rose',
        coords: [37.55018, 126.92220],
        time: '② 新手零门槛 · 每日 22:00-08:00+',
        title: 'Club B1（클럽 비원）',
        desc: '高频免门票 Hip-hop 大地库！와우산로17길 6 B1，同巷 1 分钟连刷 FF 与 Purple。',
        img: './assets/images/bar-b1.webp',
        anchor: 'bar-b1',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%EB%B9%84%EC%9B%90',
      },
      {
        id: 'bar-purple', group: 'club', label: '3', variant: 'rose',
        coords: [37.55078, 126.92295],
        time: '③ 紫色社交场 · 周三-日 22:00-07:00+',
        title: 'Purple（홍대 퍼플）',
        desc: '小红书高颜值紫色灯光 Lounge/Club！流行 + Hip-hop 兼顾，拍照社交强。',
        img: './assets/images/bar-purple.webp',
        anchor: 'bar-purple',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%ED%8D%BC%ED%94%8C',
      },
      {
        id: 'bar-aura', group: 'club', label: '4', variant: 'rose',
        coords: [37.55232, 126.92195],
        time: '④ EDM 大舞台 · 周三-日 22:00-07:00+',
        title: 'Club Aura（클럽 아우라）',
        desc: '弘大主流电音 + Hip-hop 大舞台，距 Thursday Party 仅步 1 分钟。',
        img: './assets/images/bar-aura.webp',
        anchor: 'bar-aura',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%ED%81%B4%EB%9F%BD+%EC%95%84%EC%9A%B0%EB%9D%BC',
      },
      {
        id: 'bar-sinkhole', group: 'club', label: '5', variant: 'rose',
        coords: [37.55025, 126.92115],
        time: '⑤ BOXX 隔壁 · 每日 22:00-清晨',
        title: 'Sinkhole（홍대 싱크홀）',
        desc: '老牌低门槛地下 Hip-hop 练手场，就在 BOXX 隔壁适合顺路串场。',
        img: './assets/images/bar-sinkhole.webp',
        anchor: 'bar-sinkhole',
        naver: 'https://map.naver.com/p/search/%ED%99%8D%EB%8C%80+%EC%8B%B1%ED%81%AC%ED%99%80',
      },
      {
        id: 'bar-thursday', group: 'pub', label: '6', variant: 'terra',
        coords: [37.55195, 126.92245],
        time: '⑥ 热身第一站 · 五/六 19:00-05:00',
        title: 'Thursday Party 弘大店',
        desc: '零门票美式飞镖/Beer Pong 社交 Pub，先喝长岛冰茶微醺再进夜店。',
        img: './assets/images/bar-thursday.webp',
        anchor: 'bar-thursday',
        naver: 'https://map.naver.com/p/search/%EC%8D%B0%EC%8A%A4%EB%8D%B0%EC%9D%B4%ED%8C%8C%ED%8B%B0+%ED%99%8D%EB%8C%80',
      },
      {
        id: 'bar-ff', group: 'pub', label: '7', variant: 'terra',
        coords: [37.55045, 126.92255],
        time: '⑦ 乐队+蹦迪 · 五/六 18:00-06:00',
        title: 'Club FF（클럽 에프에프）',
        desc: '前半场听独立乐队 Live，深夜无缝变摇滚/流行蹦迪（约 10,000₩ 含 1 杯酒）。',
        img: './assets/images/bar-ff.webp',
        anchor: 'bar-ff',
        naver: 'https://map.naver.com/p/search/%ED%81%B4%EB%9F%BD+%EC%97%90%ED%94%84%EC%97%90%ED%94%84',
      },
      {
        id: 'bar-evans', group: 'lounge', label: '8', variant: 'cobalt',
        coords: [37.54980, 126.92345],
        time: '⑧ 传奇爵士 · 每日 19:00-23:00',
        title: 'Club Evans（클럽 에반스）',
        desc: '2001 年开业老牌爵士俱乐部，每晚 20:00 & 21:20 两场高水准现场演奏。',
        img: './assets/images/bar-evans.webp',
        anchor: 'bar-evans',
        naver: 'https://map.naver.com/p/search/%ED%81%B4%EB%9F%BD+%EC%97%90%EB%B0%98%EC%8A%A4',
      },
      {
        id: 'bar-5701', group: 'lounge', label: '9', variant: 'cobalt',
        coords: [37.56085, 126.92140],
        time: '⑨ 延南爵士 · 周四-日 18:30-23:00',
        title: '延南 5701（연남5701）',
        desc: '就在延南民宿圈！Naver 4.5★ 爵士 Live + 葡萄酒西餐，可 CatchTable 预约。',
        img: './assets/images/bar-5701.webp',
        anchor: 'bar-5701',
        naver: 'https://map.naver.com/p/search/%EC%97%B0%EB%82%A85701',
      },
      {
        id: 'bar-godo', group: 'lounge', label: '10', variant: 'cobalt',
        coords: [37.56255, 126.92625],
        time: '⑩ 延南清吧 · 五/六 19:00-06:00',
        title: '고도 延南店（可自带外食！）',
        desc: '70+ 鸡尾酒/90+ 威士忌开到清晨，可打包桥村炸鸡带进去配酒，步行回民宿。',
        img: './assets/images/bar-godo.webp',
        anchor: 'bar-godo',
        naver: 'https://map.naver.com/p/search/%EA%B3%A0%EB%8F%84+%EC%97%B0%EB%82%A8%EC%A0%90',
      },
      {
        id: 'bar-eumryul', group: 'lounge', label: '11', variant: 'cobalt',
        coords: [37.56530, 126.92610],
        time: '⑪ 延南黑胶 · 五/六 19:00-01:00',
        title: '现代音律（현대음률）',
        desc: 'Naver 4.6★ 复古 LP 黑胶听歌清吧，金汤力 11,000₩ 起，安静聊天微醺绝佳。',
        img: './assets/images/bar-eumryul.webp',
        anchor: 'bar-eumryul',
        naver: 'https://map.naver.com/p/search/%ED%98%84%EB%8C%80%EC%9D%8C%EB%A5%A0',
      },
    ];

    const barMarkerById = new Map();
    const bTitle = barsContainer.querySelector('[data-bars-title]');
    const bMeta = barsContainer.querySelector('[data-bars-meta]');
    const bCta = barsContainer.querySelector('[data-bars-cta]');

    function updateBarsInspector(stop) {
      if (bTitle) bTitle.textContent = `${stop.time}｜${stop.title}`;
      if (bMeta) bMeta.textContent = stop.desc;
      if (bCta && stop.anchor) bCta.setAttribute('href', `#${stop.anchor}`);
    }

    BAR_STOPS.forEach((stop) => {
      const m = L.marker(stop.coords, {
        icon: makePinIcon(stop.label, stop.variant, false),
        zIndexOffset: stop.id === 'bar-boxx' ? 220 : 0,
      })
        .addTo(map)
        .bindPopup(popupHtml(stop), { maxWidth: 265, className: 'lf-editorial-popup' });

      m.on('click', () => updateBarsInspector(stop));
      barMarkerById.set(stop.id, { marker: m, stop });
    });

    // Helper pins: Yeonnam Homestay Area, Hongdae Stn, CU Ramyeon, Kyochon Yeonnam
    L.marker([37.56230, 126.92240], { icon: makePinIcon('宿', 'ink', true), zIndexOffset: -20 })
      .addTo(map)
      .bindTooltip('延南洞民宿片区（步行回屋）', { direction: 'top', offset: [0, -14] });
    L.marker([37.55752, 126.92495], { icon: makePinIcon('地铁', 'metro', true), zIndexOffset: -40 })
      .addTo(map)
      .bindTooltip('弘大入口站 3/9 号口', { direction: 'top', offset: [0, -14] });
    L.marker([37.55068, 126.92165], { icon: makePinIcon('🍜', 'amber', true), zIndexOffset: -10 })
      .addTo(map)
      .bindTooltip('CU 拉面图书馆（距 BOXX 步 30 秒醒酒！）', { direction: 'top', offset: [0, -14] });
    L.marker([37.56210, 126.92540], { icon: makePinIcon('🍗', 'amber', true), zIndexOffset: -10 })
      .addTo(map)
      .bindTooltip('桥村炸鸡 延南店（打包去 고도 配酒/回民宿）', { direction: 'top', offset: [0, -14] });

    const barsFullBounds = L.latLngBounds([[37.5492, 126.9204], [37.5659, 126.9272]]);
    map.fitBounds(barsFullBounds, { padding: [26, 26] });

    const bPills = Array.from(barsContainer.querySelectorAll('.map-pill[data-barfilter]'));
    function applyBarsFilter(group) {
      bPills.forEach((pill) => {
        const on = pill.dataset.barfilter === group;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      polyGolden.setStyle({ opacity: group === 'all' || group === 'club' || group === 'pub' ? 0.88 : 0.16 });
      poly17gil.setStyle({ opacity: group === 'all' || group === 'club' || group === 'pub' ? 0.86 : 0.16 });

      if (group === 'all') {
        barMarkerById.forEach(({ marker }) => marker.setOpacity(1));
        map.flyToBounds(barsFullBounds, { padding: [26, 26], duration: 0.7 });
        return;
      }

      const pts = [];
      barMarkerById.forEach(({ marker, stop }) => {
        const active = stop.group === group;
        marker.setOpacity(active ? 1 : 0.25);
        if (active) pts.push(stop.coords);
      });
      if (pts.length) {
        map.flyToBounds(L.latLngBounds(pts), { padding: [46, 46], maxZoom: 17, duration: 0.7 });
      }
    }

    bPills.forEach((pill) => {
      pill.addEventListener('click', () => applyBarsFilter(pill.dataset.barfilter));
    });

    document.querySelectorAll('[data-focus-bar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = barMarkerById.get(btn.dataset.focusBar);
        if (!entry) return;
        barsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        map.flyTo(entry.stop.coords, 17, { duration: 0.65 });
        setTimeout(() => entry.marker.openPopup(), 450);
        updateBarsInspector(entry.stop);
      });
    });
  }
})();
