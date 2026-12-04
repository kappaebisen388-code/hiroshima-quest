// ==========================================
// 1. 府中町オープンデータ（観光施設一覧.xlsx）実データ
// ==========================================
const FUCHU_TOURISM_DATA = [
  {
    name: "府中町水分峡森林公園",
    address: "安芸郡府中町石コロヒ83",
    lat: 34.408787,
    lng: 132.518288,
    note: "利用無料。草摺の滝や広島湾を一望できる展望台がある自然豊かな公園。"
  },
  {
    name: "チェリーゴード空城パーク（空城山公園）",
    address: "安芸郡府中町浜田2丁目16番23号",
    lat: 34.3831386424323,
    lng: 132.509131200885,
    note: "町の中心市街地にある公園。大型遊具や屋根・机付きの休憩所を完備。"
  },
  {
    name: "府中町歴史民俗資料館",
    address: "安芸郡府中町本町二丁目15番1号 府中公民館内",
    lat: 34.3958127,
    lng: 132.5081108,
    note: "自然ジオラマや国史跡「下岡田官衙遺跡」のAR復元展示が見られる資料館。"
  }
];

// ==========================================
// 2. GTFS静的オープンデータ（stops.txt / routes.txt / stop_times.txt）実データ
// 出典：広島県バス協会 GTFSオープンデータ（広島電鉄・府中町つばきバス・広島バス）
// ==========================================
const FUCHU_BUS_STOPS = [
  {
    name: "鹿籠（かご）",
    agency: "広島バス／広島電鉄",
    routeInfo: "広島バス 21・21-2号線（宇品線）／つばきバス",
    accessNote: "広島駅から約12分・イオンモール広島府中から約8分",
    lat: 34.380006,
    lng: 132.503254
  },
  {
    name: "新大州橋",
    agency: "広島バス／広島電鉄",
    routeInfo: "広島バス 21・21-2号線（宇品線）／つばきバス",
    accessNote: "広島駅から約11分・イオンモール広島府中から約7分",
    lat: 34.384772,
    lng: 132.501187
  },
  {
    name: "空城山公園入口",
    agency: "広島電鉄（広電バス・つばきバス）",
    routeInfo: "つばきバス（右回り・左回り）／広電バス 2号線（2-6）",
    accessNote: "天神川駅北からつばきバス約6分（広電2号線約10分）",
    lat: 34.384911,
    lng: 132.510416
  },
  {
    name: "府中埃宮（ふちゅうえのみや）",
    agency: "広島電鉄（広電バス）",
    routeInfo: "広電バス 2号線（2-2）",
    accessNote: "天神川駅北から約7分（府中町歴史民俗資料館最寄り）",
    lat: 34.395771,
    lng: 132.508769
  },
  {
    name: "みくまり峡入口",
    agency: "広島電鉄（広電バス・つばきバス）",
    routeInfo: "広電バス 2号線（2-2）／つばきバス（右回り・左回り）",
    accessNote: "天神川駅北から広電2号線約9分（つばきバス約14分）",
    lat: 34.398242,
    lng: 132.512593
  }
];

// ==========================================
// 3. クエスト企業サンプルデータ（府中町工業エリア × 実GTFS・観光データ連携）
// ※企業名・特典はデモ用の架空設定
// ==========================================
const COMPANIES = [
  {
    id: "comp_1",
    name: "安芸プレシジョン精機（架空例）",
    genre: "自動車・駆動系精密部品",
    level: "Lv.2 工場見学会",
    area: "安芸郡府中町・新地工業エリア",
    lat: 34.3775,
    lng: 132.5030,
    summary: "次世代自動車のトランスミッション向け超精密歯車を製造。大手自動車メーカーを支える府中町のBtoBものづくり企業。",
    busGtfs: "広島バス 21・21-2号線（宇品線）：広島駅 発 →『鹿籠』停（乗車約12分・徒歩3分）",
    tourismSpot: "チェリーゴード空城パーク（空城山公園）（つばきバス『空城山公園入口』すぐ）",
    industryStat: "安芸郡府中町・輸送用機械器具製造業（集積エリア）",
    keyword: "ふちゅう",
    quiz: {
      question: "見学会で紹介された「超精密歯車」の加工技術によって、自動車の走行性能にどのようなメリットが生まれますか？",
      options: [
        "動力伝達のロスと騒音が減り、燃費・電費が大きく向上する",
        "車のボディの傷が自動で修復される",
        "カーナビの画面サイズが自動で広がる"
      ],
      answerIndex: 0
    },
    rewards: {
      high: {
        type: "高校生特典（地域店舗クーポン）",
        title: "府中町エリア ベーカリー＆カフェ 500円分チケット",
        desc: "工場見学のあと、空城山公園での休憩と一緒に使える地元店舗クーポンです。"
      },
      junior: {
        type: "中学生特典（探究学習・自由研究サポート）",
        title: "探究レポート素材『府中町の自動車産業と精密技術シート』",
        desc: "見学メモと町の産業データが整理され、学校の探究学習・自由研究にそのまま使えます。"
      },
      univ: {
        type: "大学生特典（就活・キャリア直結パス）",
        title: "若手生産技術エンジニアとの座談会＆1dayインターン優先枠",
        desc: "ES免除で開発・生産現場の社員と直接話せる特別セッションに参加できます。"
      }
    }
  },
  {
    id: "comp_2",
    name: "水分（みくまり）エレクトロニクス（架空例）",
    genre: "産業用センサー・制御基板",
    level: "Lv.2 工場見学会",
    area: "安芸郡府中町・茂陰工業エリア",
    lat: 34.3985,
    lng: 132.5125,
    summary: "工場の自動化ロボットやインフラ設備に使われる高精度センサーを開発。普段目に触れにくいBtoBの優良技術企業。",
    busGtfs: "広電バス 2-2号線：天神川駅北 発 →『みくまり峡入口』停（乗車約9分・徒歩1分）",
    tourismSpot: "府中町歴史民俗資料館（同路線『府中埃宮』停すぐ）／府中町水分峡森林公園",
    industryStat: "安芸郡府中町・電子部品・デバイス製造関連",
    keyword: "みくまり",
    quiz: {
      question: "同社が開発する産業用センサーは、主にどのような現場の課題解決に使われていますか？",
      options: [
        "工場の生産ラインの異常検知や省人化（自動化）",
        "家庭用の冷蔵庫の氷を自動で削る機能",
        "スマートフォンのカメラの美肌加工"
      ],
      answerIndex: 0
    },
    rewards: {
      high: {
        type: "高校生特典（地域店舗クーポン）",
        title: "府中町内 スイーツ＆ドリンク引換券（友だちシェア可）",
        desc: "見学帰りに歴史民俗資料館や水分峡森林公園とあわせて楽しめる特典です。"
      },
      junior: {
        type: "中学生特典（探究学習・自由研究サポート）",
        title: "地域の歴史×最新技術 探究ワークシート",
        desc: "府中町歴史民俗資料館のAR展示とあわせて、町の過去から未来の産業までまとめられます。"
      },
      univ: {
        type: "大学生特典（就活・キャリア直結パス）",
        title: "技術系・文系総合職 早期選考ルート案内パス",
        desc: "一般公開前の会社説明会と開発ラボ特別ツアーへの招待権です。"
      }
    }
  },
  {
    id: "comp_3",
    name: "安芸マテリアル化学（架空例）",
    genre: "環境配慮型樹脂・工業用素材",
    level: "Lv.1 オンライン説明会",
    area: "安芸郡府中町・鶴江工業エリア",
    lat: 34.3865,
    lng: 132.5015,
    summary: "リサイクル可能な軽量樹脂素材を開発し、自動車内装や物流資材に供給する素材メーカー。",
    busGtfs: "広島バス 21号線／つばきバス：イオンモール広島府中 発 →『新大州橋』停（約7分）",
    tourismSpot: "チェリーゴード空城パーク（空城山公園）（つばきバスで移動可能・徒歩圏）",
    industryStat: "広島広域都市圏・化学・プラスチック製品製造業",
    keyword: "そらじょう",
    quiz: {
      question: "同社が開発している新型樹脂素材の最大の強みは何ですか？",
      options: [
        "従来素材より軽く、使用後に再資源化（リサイクル）しやすい点",
        "水に入れると数秒で完全に溶けてなくなる点",
        "暗闇で強い光を放ち続ける点"
      ],
      answerIndex: 0
    },
    rewards: {
      high: {
        type: "高校生特典（地域店舗クーポン）",
        title: "府中町提携カフェ 季節のデザート無料券",
        desc: "オンライン説明会参加後のアンケート＆クイズ達成でもらえる地域応援クーポンです。"
      },
      junior: {
        type: "中学生特典（探究学習・自由研究サポート）",
        title: "SDGs素材図鑑カード（自由研究用データ付）",
        desc: "環境にやさしい新素材の仕組みを学校のレポートにそのまま活用できます。"
      },
      univ: {
        type: "大学生特典（就活・キャリア直結パス）",
        title: "素材開発ワークショップ体験＆人事面談チケット",
        desc: "理系・文系問わず参加できる事業企画体験への参加権です。"
      }
    }
  }
];

// ==========================================
// 4. アプリ状態管理（localStorage保存）
// ==========================================
const STORAGE_KEY = "hiroshima_quest_fuchu_gtfs_v2";

let appState = loadState();
let selectedCompanyId = COMPANIES[0].id;
let checkedInCompanyId = null;
let leafletMap = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
  }
  return {
    grade: "high",
    clearedIds: [],
    usedRewardIds: []
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

// ==========================================
// 5. 初期化処理
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeaderControls();
  initMap();
  renderDetailCard(selectedCompanyId);
  initQuestView();
  renderZukan();
  renderRewards();
});

function initNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const views = document.querySelectorAll(".view");

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;

      navBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      views.forEach((v) => v.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");

      if (targetId === "view-map" && leafletMap) {
        setTimeout(() => leafletMap.invalidateSize(), 100);
      }
      if (targetId === "view-zukan") renderZukan();
      if (targetId === "view-reward") renderRewards();
    });
  });
}

function initHeaderControls() {
  const gradeSelect = document.getElementById("grade-select");
  gradeSelect.value = appState.grade;

  gradeSelect.addEventListener("change", (e) => {
    appState.grade = e.target.value;
    saveState();
    renderDetailCard(selectedCompanyId);
    renderZukan();
    renderRewards();
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    if (confirm("デモの進行状況（スタンプ・図鑑・クーポン）を初期状態に戻しますか？")) {
      appState = { grade: gradeSelect.value, clearedIds: [], usedRewardIds: [] };
      checkedInCompanyId = null;
      saveState();
      renderDetailCard(selectedCompanyId);
      resetQuestForm();
      renderZukan();
      renderRewards();
      alert("初期状態にリセットしました。");
    }
  });
}

// ==========================================
// 6. 地図描画（DoboX 立地ギャップ ＋ 府中町観光・GTFSバス停実座標）
// ==========================================
function initMap() {
  leafletMap = L.map("map").setView([34.392, 132.508], 13);

  L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png", {
    attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">国土地理院</a>'
  }).addTo(leafletMap);

  // 学生の商業・生活圏（府中町大須・イオンモール周辺）
  L.circle([34.3945, 132.4985], {
    color: "#2563eb",
    fillColor: "#3b82f6",
    fillOpacity: 0.18,
    radius: 750
  })
    .addTo(leafletMap)
    .bindPopup("<b>【学生の商業・生活圏（府中町大須周辺）】</b><br>DoboX徒歩圏内充実度：高スコア域。大型商業施設や駅があり普段学生が集まるエリア。");

  // BtoB工業エリア（新地・茂陰・鶴江エリア）
  L.circle([34.3820, 132.5025], {
    color: "#d97706",
    fillColor: "#f59e0b",
    fillOpacity: 0.22,
    radius: 800
  })
    .addTo(leafletMap)
    .bindPopup("<b>【BtoB工業エリア（府中町新地・鶴江）】</b><br>DoboX徒歩圏内充実度：低スコア域。ものづくり企業が集積するが、学生の日常動線から離れているエリア。");

  L.circle([34.3985, 132.5125], {
    color: "#d97706",
    fillColor: "#f59e0b",
    fillOpacity: 0.22,
    radius: 650
  })
    .addTo(leafletMap)
    .bindPopup("<b>【内陸工業エリア（府中町茂陰周辺）】</b><br>広電バス2号線・つばきバスと周辺観光施設を組み合わせることでアクセスしやすい企業集積ゾーン。");

  // 府中町「観光施設一覧.xlsx」の実データ3施設を紫色の丸印でプロット
  FUCHU_TOURISM_DATA.forEach((spot) => {
    L.circleMarker([spot.lat, spot.lng], {
      radius: 8,
      color: "#ffffff",
      weight: 2,
      fillColor: "#9333ea",
      fillOpacity: 0.95
    })
      .addTo(leafletMap)
      .bindPopup(
        `<b>🟣【府中町観光オープンデータ】<br>${spot.name}</b><br><small>${spot.address}</small><br><p style="margin-top:4px;font-size:11px;">${spot.note}</p>`
      );
  });

  // GTFS静的データ（stops.txt）の実バス停5箇所を緑色の丸印でプロット
  FUCHU_BUS_STOPS.forEach((stop) => {
    L.circleMarker([stop.lat, stop.lng], {
      radius: 7,
      color: "#ffffff",
      weight: 2,
      fillColor: "#16a34a",
      fillOpacity: 0.95
    })
      .addTo(leafletMap)
      .bindPopup(
        `<b>🟢【GTFSバス停実データ】${stop.name}</b><br><small>運行：${stop.agency}</small><br><p style="margin-top:4px;font-size:11px;">路線：${stop.routeInfo}<br>目安：${stop.accessNote}</p>`
      );
  });

  // クエスト企業のピン配置
  COMPANIES.forEach((comp) => {
    const marker = L.marker([comp.lat, comp.lng]).addTo(leafletMap);
    marker.bindPopup(`<b>${comp.name}</b><br>${comp.genre}<br><small>タップして詳細を表示</small>`);
    marker.on("click", () => {
      selectedCompanyId = comp.id;
      renderDetailCard(comp.id);
    });
  });
}

function renderDetailCard(companyId) {
  const comp = COMPANIES.find((c) => c.id === companyId);
  if (!comp) return;

  const isCleared = appState.clearedIds.includes(comp.id);
  const currentReward = comp.rewards[appState.grade];
  const container = document.getElementById("quest-detail-card");

  container.innerHTML = `
    <div class="tag-row">
      <span class="tag tag-genre">${comp.genre}</span>
      <span class="tag tag-level">${comp.level}</span>
      ${isCleared ? '<span class="tag badge-done">✅ クリア済</span>' : ""}
    </div>
    <h3>${comp.name}</h3>
    <p class="detail-desc">${comp.summary}</p>
    <div class="opendata-box">
      <div class="opendata-item">
        <span class="opendata-label">🟢 GTFSバス実データ連携（路線・時刻表算出）</span>
        ${comp.busGtfs}
      </div>
      <div class="opendata-item">
        <span class="opendata-label">🟣 府中町観光オープンデータ連携（周辺立ち寄り）</span>
        ${comp.tourismSpot}
      </div>
      <div class="opendata-item">
        <span class="opendata-label">🎁 現在のモードの達成報酬</span>
        ${currentReward.title}
      </div>
    </div>
    <button class="btn-primary" onclick="goToQuest('${comp.id}')">
      この企業のクエストに挑戦する →
    </button>
  `;
}

window.goToQuest = function (companyId) {
  selectedCompanyId = companyId;
  const select = document.getElementById("quest-company-select");
  select.value = companyId;
  resetQuestForm();
  document.querySelector('.nav-btn[data-target="view-quest"]').click();
};

// ==========================================
// 7. クエスト挑戦（チェックイン＆クイズ）
// ==========================================
function initQuestView() {
  const select = document.getElementById("quest-company-select");
  COMPANIES.forEach((comp) => {
    const opt = document.createElement("option");
    opt.value = comp.id;
    opt.textContent = `${comp.name}（${comp.genre}）`;
    select.appendChild(opt);
  });

  select.addEventListener("change", (e) => {
    selectedCompanyId = e.target.value;
    resetQuestForm();
  });

  resetQuestForm();

  document.getElementById("qr-demo-btn").addEventListener("click", () => {
    completeCheckin("現地受付のQRコードを読み取りました！");
  });

  document.getElementById("keyword-btn").addEventListener("click", () => {
    const comp = COMPANIES.find((c) => c.id === selectedCompanyId);
    const inputVal = document.getElementById("keyword-input").value.trim();
    if (inputVal === comp.keyword) {
      completeCheckin(`合言葉「${comp.keyword}」を認証しました！`);
    } else {
      const statusEl = document.getElementById("checkin-status");
      statusEl.textContent = `※合言葉が違います（デモ用ヒント：「${comp.keyword}」と入力してください）`;
      statusEl.className = "status-msg status-err";
    }
  });
}

function resetQuestForm() {
  const comp = COMPANIES.find((c) => c.id === selectedCompanyId);
  checkedInCompanyId = null;
  document.getElementById("keyword-input").value = "";
  document.getElementById("checkin-status").textContent = "";
  document.getElementById("quiz-result").textContent = "";
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("checkin-hint").textContent =
    `見学会の受付QRを読み取るか、配信中の合言葉（デモ用：「${comp.keyword}」）を入力してください。`;
}

function completeCheckin(message) {
  checkedInCompanyId = selectedCompanyId;
  const statusEl = document.getElementById("checkin-status");
  statusEl.textContent = "✅ " + message;
  statusEl.className = "status-msg status-ok";

  const comp = COMPANIES.find((c) => c.id === selectedCompanyId);
  const quizBox = document.getElementById("quiz-box");
  quizBox.classList.remove("hidden");

  document.getElementById("quiz-question").textContent = "Q. " + comp.quiz.question;
  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";

  comp.quiz.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = `${idx + 1}. ${optText}`;
    btn.addEventListener("click", () => handleQuizAnswer(idx));
    optionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIndex) {
  const comp = COMPANIES.find((c) => c.id === checkedInCompanyId);
  const resultEl = document.getElementById("quiz-result");

  if (selectedIndex === comp.quiz.answerIndex) {
    if (!appState.clearedIds.includes(comp.id)) {
      appState.clearedIds.push(comp.id);
      saveState();
    }
    const rewardTitle = comp.rewards[appState.grade].title;
    resultEl.innerHTML = `🎉 正解！スタンプを獲得しました！<br>「企業図鑑」と「報酬・特典（${rewardTitle}）」が解放されました。`;
    resultEl.className = "status-msg status-ok";
    renderDetailCard(comp.id);
  } else {
    resultEl.textContent = "❌ 惜しい！もう一度説明のポイントを思い出して選んでみましょう。";
    resultEl.className = "status-msg status-err";
  }
}

// ==========================================
// 8. ものづくり図鑑の描画
// ==========================================
function renderZukan() {
  const total = COMPANIES.length;
  const cleared = appState.clearedIds.length;
  const percent = Math.round((cleared / total) * 100);

  document.getElementById("zukan-count").textContent = `${cleared} / ${total} 社`;
  document.getElementById("zukan-bar").style.width = `${percent}%`;

  const listEl = document.getElementById("zukan-list");
  listEl.innerHTML = "";

  COMPANIES.forEach((comp) => {
    const isCleared = appState.clearedIds.includes(comp.id);
    const item = document.createElement("div");
    item.className = `zukan-item ${isCleared ? "" : "locked"}`;

    if (isCleared) {
      item.innerHTML = `
        <div class="zukan-header">
          <strong>${comp.name}</strong>
          <span class="zukan-badge badge-done">登録済</span>
        </div>
        <p class="small-text" style="margin-bottom:4px;">分野：${comp.genre} ／ ${comp.area}</p>
        <p style="font-size:12px; line-height:1.5;">${comp.summary}</p>
        <div class="zukan-memo">
          <strong>📊 統計データ連携メモ：</strong><br>${comp.industryStat}
        </div>
      `;
    } else {
      item.innerHTML = `
        <div class="zukan-header">
          <strong>？？？の企業（未発見）</strong>
          <span class="zukan-badge badge-lock">未解放</span>
        </div>
        <p class="small-text" style="margin-bottom:0;">ヒント：${comp.area}（${comp.genre}）のクエストをクリアすると図鑑に登録されます。</p>
      `;
    }
    listEl.appendChild(item);
  });
}

// ==========================================
// 9. 年代別報酬・特典の描画
// ==========================================
function renderRewards() {
  const listEl = document.getElementById("reward-list");
  listEl.innerHTML = "";

  const clearedCompanies = COMPANIES.filter((c) => appState.clearedIds.includes(c.id));

  if (clearedCompanies.length === 0) {
    listEl.innerHTML = `
      <div class="card">
        <p class="small-text" style="margin-bottom:0;">まだ獲得した報酬がありません。「マップ発見」から気になる企業を選び、クエストのクイズに正解すると年代に応じた特典がここに届きます。</p>
      </div>
    `;
    return;
  }

  clearedCompanies.forEach((comp) => {
    const reward = comp.rewards[appState.grade];
    const rewardKey = `${comp.id}_${appState.grade}`;
    const isUsed = appState.usedRewardIds.includes(rewardKey);

    const card = document.createElement("div");
    card.className = `reward-card ${isUsed ? "used" : ""}`;
    card.innerHTML = `
      <div class="reward-type">${reward.type}（提供：${comp.name}）</div>
      <div class="reward-title">${reward.title}</div>
      <p class="reward-desc">${reward.desc}</p>
      <button class="${isUsed ? "btn-secondary" : "btn-primary"}" onclick="toggleUseReward('${rewardKey}')">
        ${isUsed ? "使用済み（デモ用に元に戻す）" : "この特典・パスを使用する"}
      </button>
    `;
    listEl.appendChild(card);
  });
}

window.toggleUseReward = function (rewardKey) {
  if (appState.usedRewardIds.includes(rewardKey)) {
    appState.usedRewardIds = appState.usedRewardIds.filter((id) => id !== rewardKey);
  } else {
    appState.usedRewardIds.push(rewardKey);
  }
  saveState();
  renderRewards();
};