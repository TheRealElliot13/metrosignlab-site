(() => {
  const root = document.querySelector("[data-sign-workbench]");
  if (!root) return;

  const lang = document.documentElement.lang.startsWith("en") ? "en" : "zh";
  const viewport = root.querySelector("[data-viewport]");
  const mount = root.querySelector("[data-sign-mount]");
  const contrastChip = root.querySelector("[data-metric-contrast]");
  const distanceChip = root.querySelector("[data-metric-distance]");
  const sizeChip = root.querySelector("[data-metric-size]");
  const summaryEl = root.querySelector("[data-system-summary]");

  const SYSTEMS = {
    kanto: {
      plateBg: "#F8F8F5",
      ink: "#1A1D21",
      secondary: "#5D646E",
      exitBg: "#F2C94C",
      exitInk: "#1A1D21",
      lineColor: "#0077C8",
      transferColor: "#E03C31",
      transferColor2: "#009A44",
      bandPosition: "bottom",
      badgeRadius: 10,
      contrast: "16.8:1 AAA",
      distance: "12.0 m",
      size: "1800 × 450 mm",
      summary: {
        zh: "关东珐琅 · 暖白珐琅底、圆角站号标、底部线路色带与蓝乘黄出分区。",
        en: "Kanto Enamel · Warm enamel plate, rounded station badge, bottom line band, and blue/yellow coding."
      }
    },
    noir: {
      plateBg: "#141517",
      ink: "#FFFFFF",
      secondary: "#A8ACB2",
      exitBg: "#FFFFFF",
      exitInk: "#141517",
      lineColor: "#0077C8",
      transferColor: "#E03C31",
      transferColor2: "#009A44",
      bandPosition: "top",
      badgeRadius: 28,
      contrast: "18.3:1 AAA",
      distance: "13.5 m",
      size: "1800 × 450 mm",
      summary: {
        zh: "海湾网格 · 极黑铝板网格、严格左对齐排版、纯圆线路弹标与 45° 几何箭头。",
        en: "Noir Grid · Matte noir plate, strict left-aligned grid, circular line bullets, and 45° arrows."
      }
    },
    harbour: {
      plateBg: "#0F2442",
      ink: "#FFFFFF",
      secondary: "#B8CBE2",
      exitBg: "#F2C94C",
      exitInk: "#0F2442",
      lineColor: "#0077C8",
      transferColor: "#E03C31",
      transferColor2: "#009A44",
      bandPosition: "top",
      badgeRadius: 20,
      contrast: "14.9:1 AAA",
      distance: "12.5 m",
      size: "1800 × 450 mm",
      summary: {
        zh: "维港藏蓝 · 深海藏蓝灯箱、三栏对称站台布局、胶囊徽章与明黄出口标识。",
        en: "Harbour Navy · Deep navy lightbox, symmetric fascia, capsule badges, and bright yellow exit blocks."
      }
    }
  };

  const STATIONS = {
    mirrorBay: {
      code: "08",
      cjk: "镜湾公园",
      latin: "Mirror Bay Park",
      prevCjk: "潮汐桥",
      prevLatin: "Tidal Bridge",
      nextCjk: "东岸码头",
      nextLatin: "Eastbank Pier",
      exitCjk: "出口 A · 滨海步廊",
      exitLatin: "Exit A · Waterfront Promenade",
      transfers: [
        { code: "2", color: "#E03C31" },
        { code: "L", color: "#009A44" }
      ]
    },
    tidalBridge: {
      code: "07",
      cjk: "潮汐桥",
      latin: "Tidal Bridge",
      prevCjk: "西港总站",
      prevLatin: "Westport Terminal",
      nextCjk: "镜湾公园",
      nextLatin: "Mirror Bay Park",
      exitCjk: "出口 B · 港口美术馆",
      exitLatin: "Exit B · Harbour Art Museum",
      transfers: [{ code: "2", color: "#E03C31" }]
    },
    cloudwalk: {
      code: "M2-04",
      cjk: "云栈中庭",
      latin: "Cloudwalk Atrium",
      prevCjk: "星台",
      prevLatin: "Star Terrace",
      nextCjk: "风塔广场",
      nextLatin: "Windtower Square",
      exitCjk: "出口 C · 空港快线大厅",
      exitLatin: "Exit C · Airlink Concourse",
      transfers: [
        { code: "M1", color: "#6F43A6" },
        { code: "A", color: "#F2B705", darkText: true }
      ]
    }
  };

  let state = {
    system: "kanto",
    mode: "lightbox",
    station: "mirrorBay"
  };

  function renderBlueprintOverlay(w, h) {
    return `
      <g class="blueprint-guides" stroke="#7CC4FA" stroke-width="1" fill="none">
        <rect x="24" y="24" width="${w - 48}" height="${h - 48}" stroke-dasharray="6 5" opacity="0.72" />
        <line x1="24" y1="12" x2="${w - 24}" y2="12" opacity="0.55" />
        <line x1="24" y1="7" x2="24" y2="17" opacity="0.8" />
        <line x1="${w - 24}" y1="7" x2="${w - 24}" y2="17" opacity="0.8" />
        <rect x="${w / 2 - 58}" y="3" width="116" height="17" rx="4" fill="#10253B" stroke="none" />
        <text x="${w / 2}" y="15" text-anchor="middle" fill="#A5D8FF" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, monospace">1800 mm · SAFE 40</text>
      </g>
    `;
  }

  function renderSignSVG() {
    const s = SYSTEMS[state.system];
    const st = STATIONS[state.station];
    const isBlueprint = state.mode === "blueprint";
    const w = 900;
    const h = 236;

    const bg = isBlueprint ? "#132B45" : s.plateBg;
    const ink = isBlueprint ? "#E6F4FF" : s.ink;
    const secondary = isBlueprint ? "#8EC8F6" : s.secondary;
    const bandY = s.bandPosition === "top" ? 0 : h - 16;
    const contentOffsetY = s.bandPosition === "top" ? 16 : 0;

    const badgeFill = isBlueprint ? "none" : s.lineColor;
    const badgeStroke = isBlueprint ? "#7CC4FA" : "none";
    const exitFill = isBlueprint ? "none" : s.exitBg;
    const exitStroke = isBlueprint ? "#7CC4FA" : "none";
    const exitTextColor = isBlueprint ? "#E6F4FF" : s.exitInk;

    const isCentered = state.system === "harbour";
    const titleX = isCentered ? w / 2 : 128;
    const titleAnchor = isCentered ? "middle" : "start";

    const badgeMarkup =
      state.system === "harbour"
        ? `<rect x="40" y="${42 + contentOffsetY}" width="64" height="36" rx="18" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1.5" />
           <text x="72" y="${66 + contentOffsetY}" text-anchor="middle" fill="#FFFFFF" font-size="19" font-weight="700">${st.code}</text>`
        : `<rect x="44" y="${38 + contentOffsetY}" width="58" height="58" rx="${s.badgeRadius}" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="1.5" />
           <text x="73" y="${75 + contentOffsetY}" text-anchor="middle" fill="#FFFFFF" font-size="${st.code.length > 2 ? 15 : 24}" font-weight="750">${st.code}</text>`;

    const transferMarkup = st.transfers
      .map((tr, idx) => {
        const x = w - 44 - (st.transfers.length - idx) * 44 + 8;
        const fill = isBlueprint ? "none" : tr.color;
        const stroke = isBlueprint ? "#7CC4FA" : "none";
        const tInk = isBlueprint ? "#E6F4FF" : tr.darkText ? "#141517" : "#FFFFFF";
        const rx = state.system === "noir" ? 16 : state.system === "harbour" ? 14 : 8;
        return `
          <rect x="${x}" y="${44 + contentOffsetY}" width="34" height="34" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" />
          <text x="${x + 17}" y="${67 + contentOffsetY}" text-anchor="middle" fill="${tInk}" font-size="15" font-weight="750">${tr.code}</text>
        `;
      })
      .join("");

    const dividerColor = isBlueprint
      ? "rgba(124, 196, 250, 0.3)"
      : state.system === "kanto"
        ? "rgba(26, 29, 33, 0.12)"
        : "rgba(255, 255, 255, 0.16)";

    return `
      <svg class="sign-plate" viewBox="0 0 ${w} ${h}" role="img" aria-label="${st.cjk} ${st.latin}">
        <rect width="${w}" height="${h}" rx="10" fill="${bg}" />
        <rect x="0" y="${bandY}" width="${w}" height="16" fill="${isBlueprint ? "#2D6A9F" : s.lineColor}" />

        ${badgeMarkup}

        <text x="${titleX}" y="${76 + contentOffsetY}" text-anchor="${titleAnchor}" fill="${ink}" font-size="44" font-weight="750" letter-spacing="-0.02em">${st.cjk}</text>
        <text x="${titleX}" y="${108 + contentOffsetY}" text-anchor="${titleAnchor}" fill="${secondary}" font-size="21" font-weight="550">${st.latin}</text>

        ${transferMarkup}

        <line x1="40" y1="${134 + contentOffsetY}" x2="${w - 40}" y2="${134 + contentOffsetY}" stroke="${dividerColor}" stroke-width="1.2" />

        <!-- Previous station -->
        <g transform="translate(40, ${152 + contentOffsetY})">
          <path d="M12 12 L4 12 M9 6 L3 12 L9 18" stroke="${secondary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <text x="24" y="13" fill="${ink}" font-size="16" font-weight="650">${st.prevCjk}</text>
          <text x="24" y="31" fill="${secondary}" font-size="12.5" font-weight="500">${st.prevLatin}</text>
        </g>

        <!-- Exit block -->
        <g transform="translate(${w / 2 - 140}, ${148 + contentOffsetY})">
          <rect width="280" height="44" rx="8" fill="${exitFill}" stroke="${exitStroke}" stroke-width="1.4" />
          <text x="140" y="21" text-anchor="middle" fill="${exitTextColor}" font-size="14.5" font-weight="700">${st.exitCjk}</text>
          <text x="140" y="36" text-anchor="middle" fill="${exitTextColor}" font-size="11.5" font-weight="550" opacity="0.88">${st.exitLatin}</text>
        </g>

        <!-- Next station -->
        <g transform="translate(${w - 40}, ${152 + contentOffsetY})">
          <path d="M-12 12 L-4 12 M-9 6 L-3 12 L-9 18" stroke="${secondary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none" />
          <text x="-24" y="13" text-anchor="end" fill="${ink}" font-size="16" font-weight="650">${st.nextCjk}</text>
          <text x="-24" y="31" text-anchor="end" fill="${secondary}" font-size="12.5" font-weight="500">${st.nextLatin}</text>
        </g>

        ${isBlueprint ? renderBlueprintOverlay(w, h) : ""}
      </svg>
    `;
  }

  function update() {
    const s = SYSTEMS[state.system];
    viewport.dataset.mode = state.mode;
    mount.innerHTML = renderSignSVG();
    if (contrastChip) contrastChip.textContent = `WCAG 2.2 · ${s.contrast}`;
    if (distanceChip) distanceChip.textContent = `1:100 · ${s.distance}`;
    if (sizeChip) sizeChip.textContent = s.size;
    if (summaryEl) summaryEl.textContent = s.summary[lang];

    root.querySelectorAll("[data-set-system]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setSystem === state.system));
    });
    root.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setMode === state.mode));
    });
    root.querySelectorAll("[data-set-station]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setStation === state.station));
    });
  }

  root.addEventListener("click", (e) => {
    const sysBtn = e.target.closest("[data-set-system]");
    if (sysBtn) {
      state.system = sysBtn.dataset.setSystem;
      update();
      return;
    }
    const modeBtn = e.target.closest("[data-set-mode]");
    if (modeBtn) {
      state.mode = modeBtn.dataset.setMode;
      update();
      return;
    }
    const stBtn = e.target.closest("[data-set-station]");
    if (stBtn) {
      state.station = stBtn.dataset.setStation;
      update();
    }
  });

  update();
})();
