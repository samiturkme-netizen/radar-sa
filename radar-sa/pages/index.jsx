import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowRight, Sparkles, TrendingUp, Clock, Info, Loader2, CheckCircle2, Flame, Leaf, Users, Calendar, Zap, GitCompare, Mail, Calculator, Radio, AlertCircle, X, Copy, ChevronDown, ChevronUp, LogOut } from 'lucide-react';

// ============================================================================
// ANA TRENDLER · 20 trend, KSA Ev Tekstili, 2026 Mayıs
// caughtRecently=true olanlar son 12 saatlik taramada yakalananlar
// ============================================================================
const TRENDS = [
  { id:1,  name:"Sadu Desenli Nevresim Takımı",        nameAr:"طقم مفارش بنقش السدو",                category:"BEDDING", platforms:["Snapchat","Salla","Instagram"], virality:71, commercial:78, saturation:28, velocity:156, audience:"1.6M", window:124, season:"MİLLİ GÜN",       caughtRecently:false, est_monthly_units:18000, suggested_moq:"2,000m", retail_price_sar:[180,260], tags:["bedevi","gelenek","perkal","sadu"] },
  { id:2,  name:"Milli Gün Yeşil Nevresimler",         nameAr:"مفارش خضراء لليوم الوطني",            category:"BEDDING", platforms:["TikTok","Snapchat","Salla"],    virality:65, commercial:82, saturation:22, velocity:198, audience:"1.1M", window:125, season:"MİLLİ GÜN",       caughtRecently:true,  est_monthly_units:22000, suggested_moq:"3,000m", retail_price_sar:[140,210], tags:["milli gün","yeşil","hediye","limitli"] },
  { id:3,  name:"Bambu Serinletici Çarşaf",            nameAr:"ملاءات بامبو منعشة",                  category:"BEDDING", platforms:["Instagram","Snapchat","Noon"],  virality:76, commercial:84, saturation:41, velocity:112, audience:"2.4M", window:92,  season:"YAZ ZİRVESİ",     caughtRecently:false, est_monthly_units:34000, suggested_moq:"5,000m", retail_price_sar:[160,240], tags:["serinletici","bambu","yaz"] },
  { id:4,  name:"Avrupa Keten Nevresim (Sade Lüks)",   nameAr:"مفارش كتان أوروبي (فخامة هادئة)",      category:"BEDDING", platforms:["Instagram","Snapchat","Salla"], virality:79, commercial:81, saturation:38, velocity:94,  audience:"1.8M", window:135, season:"—",               caughtRecently:false, est_monthly_units:14000, suggested_moq:"1,500m", retail_price_sar:[320,480], tags:["keten","nötr","premium"] },
  { id:5,  name:"İşlemeli Çeyiz Sofra Takımı",         nameAr:"طقم سفرة جهاز مطرز",                  category:"TABLE",   platforms:["Snapchat","Instagram","Salla"], virality:73, commercial:86, saturation:54, velocity:68,  audience:"1.5M", window:78,  season:"DÜĞÜN SEZONU",    caughtRecently:false, est_monthly_units:9500,  suggested_moq:"500 set", retail_price_sar:[280,560], tags:["çeyiz","işlemeli","düğün"] },
  { id:6,  name:"Kadife Ramazan Meclis Takımı",        nameAr:"طقم مجلس رمضان مخمل",                category:"MAJLIS",  platforms:["Snapchat","Instagram","Salla"], virality:64, commercial:88, saturation:18, velocity:178, audience:"920K", window:268, season:"RAMAZAN 2027",    caughtRecently:true,  est_monthly_units:7800,  suggested_moq:"800 set", retail_price_sar:[680,1200],tags:["kadife","meclis","ramazan"] },
  { id:7,  name:"Modüler Yer Minderi Kılıfı",          nameAr:"أغطية مدادات أرضية معيارية",          category:"MAJLIS",  platforms:["TikTok","Snapchat","Salla"],    virality:69, commercial:79, saturation:33, velocity:131, audience:"1.3M", window:142, season:"—",               caughtRecently:false, est_monthly_units:12500, suggested_moq:"1,000 set", retail_price_sar:[240,420], tags:["modüler","yer minderi","yıkanabilir"] },
  { id:8,  name:"Mikrofiber Serinletici Yastık",       nameAr:"وسادة ميكروفايبر منعشة",              category:"BEDDING", platforms:["Instagram","Snapchat","Noon"],  virality:67, commercial:76, saturation:58, velocity:89,  audience:"1.8M", window:62,  season:"YAZ ZİRVESİ",     caughtRecently:false, est_monthly_units:28000, suggested_moq:"3,000 adet", retail_price_sar:[80,140], tags:["serinletici","jel","yaz"] },
  { id:9,  name:"Premium İşlemeli Seccade",            nameAr:"سجادة صلاة مطرزة فاخرة",              category:"ACCENT",  platforms:["Snapchat","Salla","Amazon.sa"], virality:72, commercial:81, saturation:44, velocity:103, audience:"2.1M", window:184, season:"—",               caughtRecently:false, est_monthly_units:16000, suggested_moq:"1,500 adet", retail_price_sar:[120,280], tags:["seccade","kadife","hediye"] },
  { id:10, name:"Arap Alfabesi Çocuk Nevresimi",       nameAr:"مفارش أطفال بالحروف العربية",         category:"KIDS",    platforms:["Snapchat","TikTok","Salla"],    virality:78, commercial:74, saturation:24, velocity:167, audience:"1.2M", window:96,  season:"OKULA DÖNÜŞ",     caughtRecently:true,  est_monthly_units:15000, suggested_moq:"2,000m", retail_price_sar:[110,180], tags:["alfabe","iki dilli","çocuk"] },
  { id:11, name:"Akıllı Serinletici Yatak Pedi",       nameAr:"مرتبة علوية ذكية للتبريد",            category:"BEDDING", platforms:["Instagram","TikTok","Noon"],    virality:70, commercial:87, saturation:19, velocity:234, audience:"1.0M", window:158, season:"—",               caughtRecently:true,  est_monthly_units:8500,  suggested_moq:"800 adet", retail_price_sar:[440,780], tags:["akıllı","serinletme","uyku"] },
  { id:12, name:"Premium Karartma Perdesi",            nameAr:"ستائر تعتيم فاخرة",                   category:"ACCENT",  platforms:["Instagram","Snapchat","Salla"], virality:58, commercial:82, saturation:47, velocity:71,  audience:"1.6M", window:88,  season:"YAZ ZİRVESİ",     caughtRecently:false, est_monthly_units:11000, suggested_moq:"1,000m", retail_price_sar:[220,440], tags:["karartma","üç katlı","salon"] },
  { id:13, name:"Dış Mekan Meclis Minderi",            nameAr:"مدادات مجلس خارجية",                  category:"OUTDOOR", platforms:["Instagram","Snapchat","Salla"], virality:63, commercial:79, saturation:26, velocity:118, audience:"1.1M", window:187, season:"KIŞ HAZIRLIĞI",   caughtRecently:false, est_monthly_units:8000,  suggested_moq:"600 set", retail_price_sar:[320,580], tags:["dış mekan","UV","çöl"] },
  { id:14, name:"Hamam Stili Havlu Takımı",            nameAr:"طقم مناشف حمام تركي",                category:"BATH",    platforms:["Instagram","Salla","Noon"],     virality:71, commercial:75, saturation:39, velocity:97,  audience:"1.4M", window:124, season:"DÜĞÜN HEDİYESİ",  caughtRecently:false, est_monthly_units:19000, suggested_moq:"1,000 set", retail_price_sar:[180,320], tags:["hamam","türk pamuğu","hediye"] },
  { id:15, name:"Özel İsimli Yastık Kılıfı",           nameAr:"أكياس وسائد بأسماء مخصصة",            category:"BEDDING", platforms:["TikTok","Snapchat","Salla"],    virality:81, commercial:72, saturation:36, velocity:143, audience:"1.9M", window:102, season:"—",               caughtRecently:false, est_monthly_units:25000, suggested_moq:"1,500 adet", retail_price_sar:[65,120], tags:["monogram","kişisel","sateen"] },
  { id:16, name:"Geri Dönüşümlü Pamuk Nevresim",       nameAr:"مفارش قطن معاد تدويره",              category:"BEDDING", platforms:["Instagram","Snapchat","Salla"], virality:66, commercial:77, saturation:17, velocity:189, audience:"880K", window:218, season:"VİZYON 2030",     caughtRecently:true,  est_monthly_units:6500,  suggested_moq:"1,500m", retail_price_sar:[200,340], tags:["geri dönüşüm","sürdürülebilir","GOTS"] },
  { id:17, name:"Anti-Alerjik Nevresim Takımı",        nameAr:"طقم مفارش مضاد للحساسية",            category:"BEDDING", platforms:["Instagram","Noon","Amazon.sa"], virality:59, commercial:81, saturation:22, velocity:124, audience:"1.2M", window:167, season:"—",               caughtRecently:false, est_monthly_units:11000, suggested_moq:"2,000m", retail_price_sar:[240,400], tags:["hipoalerjenik","akar","aile"] },
  { id:18, name:"Boho-Suudi Süs Yastıkları",           nameAr:"وسائد زينة بوهيمية سعودية",          category:"ACCENT",  platforms:["TikTok","Snapchat","Salla"],    virality:74, commercial:68, saturation:31, velocity:138, audience:"1.0M", window:116, season:"—",               caughtRecently:false, est_monthly_units:14000, suggested_moq:"1,200 adet", retail_price_sar:[95,180], tags:["boho","sadu","aksan"] },
  { id:19, name:"Mısır Pamuğu 600 Tel Çarşaf",         nameAr:"ملاءات قطن مصري 600 خيط",            category:"BEDDING", platforms:["Instagram","Noon","Amazon.sa"], virality:62, commercial:88, saturation:67, velocity:28,  audience:"2.3M", window:54,  season:"LÜKS",            caughtRecently:false, est_monthly_units:21000, suggested_moq:"2,500m", retail_price_sar:[480,820], tags:["mısır giza","sateen","lüks"] },
  { id:20, name:"Düğün Sofra Takımı",                  nameAr:"طقم سفرة الأعراس",                    category:"TABLE",   platforms:["Snapchat","Instagram","Salla"], virality:75, commercial:83, saturation:61, velocity:84,  audience:"1.3M", window:71,  season:"DÜĞÜN SEZONU",    caughtRecently:false, est_monthly_units:10000, suggested_moq:"600 set", retail_price_sar:[320,640], tags:["sofra","düğün","ev sahipliği"] },
];

// ============================================================================
// ERKEN UYARILAR · Radar'a girmeden YAKALANMIŞ ön-sinyaller
// Çok yüksek velocity + çok düşük kitle = patlamak üzere
// ============================================================================
const EARLY_SIGNALS = [
  { id:101, name:"AI Tasarımlı Kişisel Nevresim",      nameAr:"مفارش مخصصة بتصميم ذكاء اصطناعي",   category:"BEDDING", platforms:["TikTok","Snapchat"],      virality:78, commercial:64, saturation:6,  velocity:412, audience:"95K",  window:240, season:"—",            est_monthly_units:1800, suggested_moq:"500m",  retail_price_sar:[180,280], caught_ago:"6 saat önce", tags:["ai","kişisel","tasarım"] },
  { id:102, name:"Bayan Hac Hazırlık Çantası + Tekstil", nameAr:"حقيبة حج نسائية مع مستلزمات",     category:"OUTDOOR", platforms:["Snapchat","TikTok"],    virality:86, commercial:71, saturation:9,  velocity:285, audience:"210K", window:380, season:"HAC 2027",     est_monthly_units:2400, suggested_moq:"300 set", retail_price_sar:[240,420], caught_ago:"11 saat önce", tags:["hac","kadın","seyahat"] },
  { id:103, name:"Aile Adı İşlemeli Çarşaf Setleri",   nameAr:"أطقم ملاءات بأسماء العائلة",         category:"BEDDING", platforms:["TikTok","Snapchat"],      virality:83, commercial:69, saturation:8,  velocity:340, audience:"180K", window:290, season:"—",            est_monthly_units:1500, suggested_moq:"400m",  retail_price_sar:[280,480], caught_ago:"14 saat önce", tags:["aile","monogram","kişisel"] },
  { id:104, name:"Anti-Leke Akıllı Sofra Bezi",        nameAr:"مفرش طاولة ذكي مضاد للبقع",          category:"TABLE",   platforms:["Instagram","TikTok"],     virality:71, commercial:76, saturation:5,  velocity:222, audience:"140K", window:310, season:"—",            est_monthly_units:1200, suggested_moq:"600 set", retail_price_sar:[160,260], caught_ago:"21 saat önce", tags:["leke","akıllı","kahve"] },
  { id:105, name:"Çocuk Sensorial (Dokunsal) Battaniye", nameAr:"بطانية أطفال حسية للمس",            category:"KIDS",    platforms:["Snapchat","TikTok"],      virality:74, commercial:67, saturation:7,  velocity:268, audience:"125K", window:265, season:"OKULA DÖNÜŞ",  est_monthly_units:1700, suggested_moq:"500 adet", retail_price_sar:[140,240], caught_ago:"32 saat önce", tags:["sensorial","dokunsal","otizm dostu"] },
];

// ============================================================================
// HESAPLAMALAR
// ============================================================================
const horizonScore = (t) => {
  const freshness  = (100 - t.saturation) * 0.35;
  const momentum   = Math.max(0, Math.min(220, t.velocity)) / 220 * 100 * 0.30;
  const runway     = Math.min(200, t.window) / 200 * 100 * 0.20;
  const commercial = t.commercial * 0.15;
  return Math.round(freshness + momentum + runway + commercial);
};

const statusLabel = (s) =>
  s < 30 ? "Yeni Fırsat" :
  s < 55 ? "Yükselişte" :
  s < 75 ? "Zirvede" :
  "Doymuş Pazar";

const statusKind = (s) =>
  s < 30 ? "fresh" :
  s < 55 ? "rising" :
  s < 75 ? "peak" :
  "saturated";

const monthsFromDays = (d) => {
  if (d < 45) return `${Math.round(d/7)} hafta`;
  return `${Math.round(d/30)} ay`;
};

// Mini sparkline path generator
const sparklinePath = (trend, w=120, h=36) => {
  const points = [];
  const v = trend.velocity;
  const sat = trend.saturation;
  const seed = trend.id;
  let val = 30 + (sat * 0.3);
  for (let i = 0; i < 30; i++) {
    const trendVal = (v / 30) * 0.6;
    const noise = Math.sin(i * 0.7 + seed * 1.3) * 4 + Math.cos(i * 1.1 + seed * 0.7) * 3;
    val += trendVal + noise;
    val = Math.max(8, Math.min(95, val));
    points.push(val);
  }
  const max = Math.max(...points), min = Math.min(...points);
  const pad = 3;
  const norm = (p) => h - pad - ((p - min) / Math.max(1, max - min)) * (h - 2 * pad);
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${(i / 29) * w} ${norm(p)}`).join(' ');
};

const CATEGORIES = [
  { key:"ALL",     label:"TÜMÜ" },
  { key:"BEDDING", label:"NEVRESİM" },
  { key:"MAJLIS",  label:"MECLİS" },
  { key:"ACCENT",  label:"AKSESUAR" },
  { key:"BATH",    label:"BANYO" },
  { key:"TABLE",   label:"SOFRA" },
  { key:"KIDS",    label:"ÇOCUK" },
  { key:"OUTDOOR", label:"DIŞ MEKAN" },
];

const SORTS = [
  { key:"horizon",    label:"3 AY FIRSAT PUANI" },
  { key:"velocity",   label:"BÜYÜME HIZI" },
  { key:"virality",   label:"VİRAL ETKİ" },
  { key:"commercial", label:"TİCARİ DEĞER" },
];

// ============================================================================
// COMPONENT
// ============================================================================
export default function TrendRadar() {
  // Core state
  const [niche, setNiche] = useState("");
  const [activeNiche, setActiveNiche] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortKey, setSortKey] = useState("horizon");

  // Selected trend for AI analysis
  const [selected, setSelected] = useState(null);
  const [brief, setBrief] = useState("");
  const [loadingBrief, setLoadingBrief] = useState(false);
  const [briefError, setBriefError] = useState("");

  // Compare mode
  const [compareMode, setCompareMode] = useState(false);
  const [compareSet, setCompareSet] = useState([]);
  const [compareResult, setCompareResult] = useState("");
  const [loadingCompare, setLoadingCompare] = useState(false);

  // Weekly plan
  const [weeklyPlan, setWeeklyPlan] = useState("");
  const [loadingWeekly, setLoadingWeekly] = useState(false);
  const [weeklyOpen, setWeeklyOpen] = useState(false);

  // Email generator
  const [emailDraft, setEmailDraft] = useState("");
  const [loadingEmail, setLoadingEmail] = useState(false);

  // Price calculator
  const [priceOpen, setPriceOpen] = useState(false);
  const [priceFabric, setPriceFabric] = useState("");
  const [priceMoq, setPriceMoq] = useState("");
  const [priceMargin, setPriceMargin] = useState("");
  const [priceResult, setPriceResult] = useState("");
  const [loadingPrice, setLoadingPrice] = useState(false);

  // 🔴 CANLI VERİ TARAMA (yeni özellik)
  const [liveTrends, setLiveTrends] = useState(null);
  const [liveEarlySignals, setLiveEarlySignals] = useState(null);
  const [lastRefresh, setLastRefresh] = useState(null);
  const [loadingRefresh, setLoadingRefresh] = useState(false);
  const [refreshError, setRefreshError] = useState("");
  const [refreshStep, setRefreshStep] = useState("");

  // 📚 GEÇMİŞ TREND ANALİZİ
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyResult, setHistoryResult] = useState("");
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const analysisRef = useRef(null);
  const compareRef = useRef(null);
  const weeklyRef = useRef(null);
  const historyRef = useRef(null);

  const filtered = useMemo(() => {
    const source = liveTrends || TRENDS;
    let list = source.map((t) => ({ ...t, horizon: horizonScore(t) }));
    if (category !== "ALL") list = list.filter((t) => t.category === category);
    list.sort((a, b) => (b[sortKey] ?? b.horizon) - (a[sortKey] ?? a.horizon));
    return list;
  }, [category, sortKey, liveTrends]);

  const earlyEnriched = useMemo(() => {
    const source = liveEarlySignals || EARLY_SIGNALS;
    return source.map(t => ({ ...t, horizon: horizonScore(t) }));
  }, [liveEarlySignals]);

  const recentlyCaught = useMemo(() => {
    const source = liveTrends || TRENDS;
    return source.filter(t => t.caughtRecently).map(t => ({ ...t, horizon: horizonScore(t) }));
  }, [liveTrends]);

  // ==========================================================================
  // AI FUNCTIONS
  // ==========================================================================
  const callAI = async (prompt, max_tokens=800) => {
    const res = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    return (data.content || []).map((b) => b.text || "").join("\n").trim();
  };

  // 🔴 CANLI VERİ TARAMA — web araması ile gerçek trendleri çek
  const runRefresh = async () => {
    setLoadingRefresh(true);
    setRefreshError("");
    setRefreshStep("Suudi Arabistan kaynaklarında arama yapılıyor...");

    const today = new Date();
    const tdy = today.toLocaleDateString("tr-TR");

    const prompt = `Bugün ${tdy}. Sen Suudi Arabistan ev tekstili pazarı için kıdemli bir trend araştırmacısısın.

WEB ARAMASI YAP. Şu konularda gerçek ve güncel veri topla:
- "Saudi Arabia home textile trends 2026"
- "TikTok Saudi bedding viral 2026"
- "Salla home textile bestsellers"
- "Snapchat KSA home decor trending"
- "Noon Saudi Arabia bedding popular"
- "Pinterest Saudi home interior trends"
- "Saudi home decor Riyadh"

İKİ farklı liste döndür:
1. trends: 8-12 ana trend. Mainstream olmuş, doygunluk %15-70 arası, bilinen pazarlar.
2. early_signals: 4-5 ERKEN SİNYAL. Henüz radar'a girmemiş, kitlesi küçük (50K-300K), velocity ÇOK yüksek (+200%'den fazla), doygunluk %15'in altında. Patlamak üzere olan ön-sinyaller.

Her trend Türk bir ev tekstili tedarikçisi için satılabilir olmalı.

ÇIKTI: SADECE aşağıdaki JSON. Önsöz, açıklama, kapanış YOK. Doğrudan { ile başla.

{
  "trends": [
    {
      "name": "Trend Türkçe adı (kısa, anlaşılır)",
      "nameAr": "اسم المنتج بالعربية",
      "category": "BEDDING",
      "platforms": ["TikTok", "Snapchat"],
      "virality": 75,
      "commercial": 80,
      "saturation": 35,
      "velocity": 145,
      "audience": "1.5M",
      "window": 90,
      "season": "—",
      "est_monthly_units": 15000,
      "suggested_moq": "2,000m",
      "retail_price_sar": [180, 280],
      "tags": ["etiket1", "etiket2", "etiket3"],
      "evidence": "Kaynak: ... (1 cümle gerçek kanıt)",
      "caughtRecently": true
    }
  ],
  "early_signals": [
    {
      "name": "Erken sinyal Türkçe adı",
      "nameAr": "اسم بالعربية",
      "category": "BEDDING",
      "platforms": ["TikTok", "Snapchat"],
      "virality": 80,
      "commercial": 65,
      "saturation": 8,
      "velocity": 320,
      "audience": "150K",
      "window": 280,
      "season": "—",
      "est_monthly_units": 1500,
      "suggested_moq": "400m",
      "retail_price_sar": [180, 280],
      "tags": ["etiket1"],
      "evidence": "Kaynak: ... ",
      "caught_ago": "8 saat önce"
    }
  ]
}

KURALLAR:
- name: Türkçe trend adı, kısa ve net
- nameAr: AYNI ürünün Arapça karşılığı, Suudi pazarında nasıl bilinir/aranıyorsa o şekilde
- category sadece şu değerlerden biri: BEDDING, MAJLIS, ACCENT, BATH, TABLE, KIDS, OUTDOOR
- season sadece şu değerlerden biri: "—", "HAJJ WINDOW", "EID AL-ADHA", "MİLLİ GÜN", "DÜĞÜN SEZONU", "YAZ ZİRVESİ", "RAMADAN 2027", "RIYADH SEASON", "KIŞ HAZIRLIĞI", "OKULA DÖNÜŞ", "VİZYON 2030"
- virality, commercial, saturation: 0-100 arası tamsayı
- velocity: -50 ile +400 arası (% değişim son 30 gün)
- window: 30-400 arası (gün)
- retail_price_sar: [min, max] SAR cinsinden
- evidence: GERÇEK kaynak adı veya URL parçası ile
- early_signals için saturation 15'in altında, velocity 200'ün üstünde olmalı`;

    try {
      setRefreshStep("Claude web araması yapıyor (10-30 saniye)...");
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 8000,
          messages: [{ role: "user", content: prompt }],
          tools: [{ type: "web_search_20250305", name: "web_search" }],
        }),
      });
      const data = await res.json();

      if (data.error) {
        throw new Error(data.error.message || "API hatası");
      }

      setRefreshStep("Sonuçlar işleniyor...");

      // Tüm text bloklarını birleştir
      const txt = (data.content || [])
        .map(b => b.type === "text" ? b.text : "")
        .filter(Boolean)
        .join("\n");

      // JSON'u bul ve temizle
      const cleaned = txt.replace(/```json\s*/gi, "").replace(/```\s*/g, "");
      const startIdx = cleaned.indexOf("{");
      const endIdx = cleaned.lastIndexOf("}");
      if (startIdx === -1 || endIdx === -1) {
        throw new Error("AI yanıtında JSON bulunamadı. Yanıt: " + txt.slice(0, 200));
      }

      const jsonStr = cleaned.substring(startIdx, endIdx + 1);
      const parsed = JSON.parse(jsonStr);

      if (!parsed.trends || !Array.isArray(parsed.trends) || parsed.trends.length === 0) {
        throw new Error("Geçerli trend listesi alınamadı");
      }

      const newTrends = parsed.trends.map((t, i) => ({
        id: 2000 + i,
        name: t.name || "İsimsiz trend",
        nameAr: t.nameAr || t.name_ar || "",
        category: t.category || "BEDDING",
        platforms: Array.isArray(t.platforms) ? t.platforms : ["TikTok"],
        virality: Number(t.virality) || 60,
        commercial: Number(t.commercial) || 60,
        saturation: Number(t.saturation) || 40,
        velocity: Number(t.velocity) || 50,
        audience: t.audience || "1M",
        window: Number(t.window) || 90,
        season: t.season || "—",
        est_monthly_units: Number(t.est_monthly_units) || 10000,
        suggested_moq: t.suggested_moq || "1,000m",
        retail_price_sar: Array.isArray(t.retail_price_sar) ? t.retail_price_sar : [150, 300],
        tags: Array.isArray(t.tags) ? t.tags : [],
        evidence: t.evidence || "",
        caughtRecently: t.caughtRecently !== false,
        isLive: true,
      }));

      // Erken sinyalleri de işle (varsa)
      const earlySource = parsed.early_signals || parsed.earlySignals || [];
      const newEarly = earlySource.map((t, i) => ({
        id: 3000 + i,
        name: t.name || "İsimsiz sinyal",
        nameAr: t.nameAr || t.name_ar || "",
        category: t.category || "BEDDING",
        platforms: Array.isArray(t.platforms) ? t.platforms : ["TikTok"],
        virality: Number(t.virality) || 75,
        commercial: Number(t.commercial) || 65,
        saturation: Number(t.saturation) || 10,
        velocity: Number(t.velocity) || 280,
        audience: t.audience || "150K",
        window: Number(t.window) || 280,
        season: t.season || "—",
        est_monthly_units: Number(t.est_monthly_units) || 1500,
        suggested_moq: t.suggested_moq || "400m",
        retail_price_sar: Array.isArray(t.retail_price_sar) ? t.retail_price_sar : [180, 320],
        tags: Array.isArray(t.tags) ? t.tags : [],
        evidence: t.evidence || "",
        caught_ago: t.caught_ago || "yeni yakalandı",
        isLive: true,
      }));

      setLiveTrends(newTrends);
      if (newEarly.length > 0) setLiveEarlySignals(newEarly);
      const now = new Date();
      setLastRefresh(now);
      setRefreshStep("");
      // KV'ye kalıcı kaydet
      await kvSet('live_trends', newTrends);
      await kvSet('last_refresh', now.toISOString());
    } catch (e) {
      setRefreshError("Veri çekilemedi: " + (e.message || "Bilinmeyen hata"));
      setRefreshStep("");
    } finally {
      setLoadingRefresh(false);
    }
  };

  const runBrief = async (trend) => {
    if (compareMode) {
      // In compare mode, click = toggle selection
      setCompareSet(prev => {
        const exists = prev.find(t => t.id === trend.id);
        if (exists) return prev.filter(t => t.id !== trend.id);
        if (prev.length >= 3) return prev;
        return [...prev, trend];
      });
      return;
    }
    setSelected(trend);
    setBrief("");
    setBriefError("");
    setEmailDraft("");
    setLoadingBrief(true);
    setTimeout(() => analysisRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

    const nicheLine = activeNiche
      ? `\nFİRMA PROFİLİ: ${activeNiche}\nHer satırı bu firmaya göre özelleştirin.`
      : `\n(Firma profili girilmedi — Türk tedarikçi için genel ama spesifik brifing verin.)`;

    const prompt = `Asya tedarikçilerinden (Çin, Hindistan, Pakistan, Bangladeş, Vietnam) ev tekstili/kumaş tedarik eden bir tüccara/distribütöre danışmanlık yapıyorsunuz. Müşterileri Suudi Arabistan DTC ev markaları, oteller, düğün organizatörleri, hediye perakendecileri ve AVM zincirleri. 90 gün önceden hangi ürünleri sipariş edip stoklayacaklarına karar vermeleri için tahmin istiyorlar.

Bağlam:
• Bugün: 21 Mayıs 2026. Tahmin ufku: ~90 gün (Ağustos-Eylül 2026 KSA perakende talebi).
• KSA takvimi: Kurban Bayramı ~6 Haziran, okul açılışı Ağustos ortası, Milli Gün 23 Eylül, Riyad Sezonu Ekim-Aralık. Düğün sezonu Haz-Ağu.
• Fiyatlar SAR (1 SAR ≈ 8 TL).
• Asya tedarik avantajları: Çin'den KSA 15-25 gün (deniz) / 7-10 gün (hava), Hindistan 20-30 gün, Pakistan 18-25 gün, Bangladeş 25-35 gün, Vietnam 20-28 gün. Düşük birim maliyet, geniş OEM esnekliği, GOTS/OEKO-TEX sertifika opsiyonları, büyük hacim avantajı.
• KSA alıcılar Salla, Zid, Noon, Amazon.sa'da satıyor.

TREND
  ad: ${trend.name}${trend.nameAr ? ` (${trend.nameAr})` : ''}
  kategori: ${trend.category}
  perakende kanalları: ${trend.platforms.join(", ")}
  viral skor: ${trend.virality}/100
  ticari potansiyel: ${trend.commercial}/100
  doygunluk: ${trend.saturation}/100 (${statusLabel(trend.saturation)})
  30 gün büyüme: ${trend.velocity}%
  KSA kitle: ${trend.audience}
  büyüme süresi: ${trend.window} gün
  sezon: ${trend.season}
  tahmini aylık birim satışı (KSA toplam): ${trend.est_monthly_units?.toLocaleString('tr-TR')}
  perakende fiyat aralığı (KSA): ${trend.retail_price_sar?.[0]}-${trend.retail_price_sar?.[1]} SAR
  etiketler: ${trend.tags.join(", ")}
${nicheLine}

TÜRKÇE yanıt verin. Tam olarak şu formatta. Her bölüm 1-2 net cümle. Önsöz/kapanış yok.

ÜRÜN — Hangi kumaş, dokuma, yapı tedarik edilmeli (örn: 200 tel sateen pamuk, 165gr keten, kadife 280gr). Spesifik olun.
HEDEF ALICI — Bu ürünü hangi KSA alıcı tipi satın alır (Salla DTC, otel grubu, hediye perakende, düğün organizatörü, AVM zinciri). Profil çizin: yaklaşık büyüklük, ne kadar satın alır, nerede bulunur.
TEDARİK STRATEJİSİ — Hangi Asya ülkesinden tedarik daha mantıklı ve neden (Çin: hız+çeşit, Hindistan: pamuk kalitesi, Pakistan: havlu/işleme, Bangladeş: fiyat, Vietnam: orta segment kalite). Hangi şehir/bölge spesifik (örn: Hindistan Karur tekstil bölgesi).
ZAMANLAMA — Asya'dan toplu siparişi ne zaman vermeli (KSA takvimine ve nakliye süresine göre geriye sayarak) ve hangi test hacminden başlamalı.
RİSK — En büyük risk (kalite, nakliye gecikmesi, gümrük, doygunluk, kültürel uyum) ve nasıl hedge edilir.`;

    try {
      const txt = await callAI(prompt, 800);
      setBrief(txt || "(boş yanıt)");
    } catch (e) {
      setBriefError("Sinyal kaybedildi. Lütfen tekrar deneyin.");
    } finally {
      setLoadingBrief(false);
    }
  };

  const runCompare = async () => {
    if (compareSet.length < 2) return;
    setLoadingCompare(true);
    setCompareResult("");
    setTimeout(() => compareRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

    const trendsBlock = compareSet.map((t, i) =>
`TREND ${i+1}: ${t.name}
  kategori: ${t.category}, doygunluk: ${t.saturation}/100, büyüme: ${t.velocity}%, fırsat puanı: ${horizonScore(t)}/100
  süre: ${t.window} gün, KSA kitle: ${t.audience}, aylık satış tahmini: ${t.est_monthly_units?.toLocaleString('tr-TR')} adet`
    ).join("\n\n");

    const nicheLine = activeNiche ? `\nFİRMA: ${activeNiche}` : "";

    const prompt = `Asya tedarikçilerinden ev tekstili ithal edip KSA'ya satan bir distribütör şu ${compareSet.length} trend arasından hangisine yatırım yapacağını seçmek zorunda. Bütçesi sınırlı. KSA pazarına 90 gün ufukla yatırım yapıyor.${nicheLine}

${trendsBlock}

TÜRKÇE, net ve kesin yanıt verin. Hangi Asya kaynağının (Çin/Hindistan/Pakistan/Bangladeş/Vietnam) hangi trende daha uygun olduğunu da not edin. Format:

KAZANAN — Hangi trend en akıllı yatırım, hangi Asya kaynağından tedarik edilmeli ve neden. Trendin adını söyle. (2 cümle)
İKİNCİ SIRA — Hangisi ikinci öncelik olmalı, hangi kaynaktan. (1 cümle)
ELE — Hangisinden uzak durmalı veya beklemeli ve neden. (1 cümle)
KARMA STRATEJİ — Bütçeyi nasıl bölmeli (örn: %60-30-10), hangi sırayla başlamalı, hangi tedarik rotalarını paralel kullanmalı. (2 cümle)`;

    try {
      const txt = await callAI(prompt, 600);
      setCompareResult(txt || "(boş yanıt)");
    } catch (e) {
      setCompareResult("⚠ Sinyal kaybedildi. Tekrar deneyin.");
    } finally {
      setLoadingCompare(false);
    }
  };

  const runWeekly = async () => {
    setLoadingWeekly(true);
    setWeeklyPlan("");
    setWeeklyOpen(true);
    setTimeout(() => weeklyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

    const top5 = filtered.slice(0, 5);
    const topList = top5.map(t => `• ${t.name} (fırsat: ${horizonScore(t)}, doygunluk: ${statusLabel(t.saturation)}, süre: ${t.window}g)`).join("\n");
    const nicheLine = activeNiche ? `\nFİRMA: ${activeNiche}` : "";

    const prompt = `Asya tedarikçilerinden (Çin/Hindistan/Pakistan/Bangladeş/Vietnam) ev tekstili ithal edip Suudi Arabistan'a satan bir distribütör için 7 günlük operasyonel aksiyon planı oluştur. Bugün: 21 Mayıs 2026, Perşembe.${nicheLine}

İlk 5 öncelikli trend:
${topList}

KSA takvim notu: Kurban Bayramı 6 Haziran (16 gün sonra), düğün sezonu peak, Milli Gün 23 Eylül.
Asya nakliye süresi notu: deniz yolu 15-30 gün, hava yolu 5-10 gün — siparişleri buna göre planla.

TÜRKÇE plan. Her gün için 1-2 NET ve UYGULANABİLİR aksiyon yaz. Spesifik fabrika tipi veya bölge ismi geçsin (örn: "Hindistan Karur'daki tekstil ajansından numune iste", "Çin Shaoxing kumaş pazarından fiyat al", "Pakistan Faisalabad havlu üreticisini ara"). Salla'daki rakipleri kontrol et, KSA alıcı ile görüş, fiyat listesi gönder, vb.

Format (sadece bu):
PERŞEMBE 22 MAY — aksiyon
CUMA 23 MAY — aksiyon
CUMARTESİ 24 MAY — aksiyon
PAZAR 25 MAY — aksiyon
PAZARTESİ 26 MAY — aksiyon
SALI 27 MAY — aksiyon
ÇARŞAMBA 28 MAY — aksiyon`;

    try {
      const txt = await callAI(prompt, 700);
      setWeeklyPlan(txt || "(boş yanıt)");
    } catch (e) {
      setWeeklyPlan("⚠ Sinyal kaybedildi. Tekrar deneyin.");
    } finally {
      setLoadingWeekly(false);
    }
  };

  const runEmail = async () => {
    if (!selected) return;
    setLoadingEmail(true);
    setEmailDraft("");

    const nicheLine = activeNiche ? `Tedarikçi: ${activeNiche}` : "Tedarikçi: Asya kaynaklarından (Çin, Hindistan, Pakistan, Bangladeş, Vietnam) ev tekstili ithal eden uluslararası bir distribütör";

    const prompt = `${nicheLine}, Suudi Arabistan'daki bir Salla DTC ev tekstili markasına cold outreach e-postası göndermek istiyor.

Konu trendi: ${selected.name}${selected.nameAr ? ` (${selected.nameAr})` : ''} — ${selected.category}, ${selected.season} sezonu, fırsat puanı ${horizonScore(selected)}/100
Trend etiketleri: ${selected.tags.join(", ")}

İki sürüm yaz:

ARAPÇA SÜRÜM
Konu: [Arapça konu satırı]
[Arapça gövde, 3-4 paragraf, profesyonel, samimi]

İNGİLİZCE SÜRÜM
Subject: [English subject line]
[English body, 3-4 paragraphs, professional, warm]

Mesajda şunlar olsun:
• Trendi fark ettiğinizi belirt (somut veri/sayı ile)
• Asya tedarik avantajını vurgula: geniş ürün yelpazesi, OEM/ODM esnekliği, GOTS/OEKO-TEX sertifika seçenekleri, ölçek ekonomisi, doğrudan fabrika ilişkisi
• Aracı/distribütör olmanın avantajını belirt: tek noktadan çoklu kaynak, kalite kontrol, konsolide nakliye, lokal sorun çözme
• Somut bir sonraki adım öner (numune paketi, fiyat listesi, Zoom görüşme)
• Çin tedarikçinden direkt alma karşısında avantajını nazikçe belirt (dil bariyeri yok, KC, garanti)`;

    try {
      const txt = await callAI(prompt, 900);
      setEmailDraft(txt || "(boş yanıt)");
    } catch (e) {
      setEmailDraft("⚠ Sinyal kaybedildi.");
    } finally {
      setLoadingEmail(false);
    }
  };

  const runPrice = async () => {
    if (!priceFabric || !priceMoq) return;
    setLoadingPrice(true);
    setPriceResult("");

    const prompt = `Asya'dan (Çin/Hindistan/Pakistan/Bangladeş/Vietnam) ev tekstili tedarik edip Suudi Arabistan'a satan bir distribütör şu ürün için fiyatlandırma istiyor.

ÜRÜN: ${priceFabric}
MIN SİPARİŞ MİKTARI: ${priceMoq}
${priceMargin ? `HEDEF KAR MARJI: %${priceMargin}` : ""}

Şunları hesaba kat:
• Asya FOB fiyatı (tahmin et): Çin/Hindistan vs.
• Nakliye + gümrük + KDV (KSA %15 KDV)
• Aracı/distribütör marjı
• KSA pazar fiyatları (Salla, Noon, AVM)

TÜRKÇE yanıt. Format:

ÖNERİLEN FİYAT — X SAR/birim (KSA toptan B2B fiyatı)
REKABETÇİ ARALIK — X-Y SAR/birim (alt sınır: doğrudan Çin'den alan rakip; üst sınır: premium distribütör)
MARJ ANALİZİ — Asya FOB fiyatından KSA toptana kadar marj dağılımı (1-2 cümle, somut yüzde)
SATIŞ ARGÜMANI — Alıcıya bu fiyatı nasıl savunursun: "doğrudan Çin'den almak yerine bizden almanın değeri ne" (1 cümle)`;

    try {
      const txt = await callAI(prompt, 500);
      setPriceResult(txt || "(boş yanıt)");
    } catch (e) {
      setPriceResult("⚠ Sinyal kaybedildi.");
    } finally {
      setLoadingPrice(false);
    }
  };

  // 📚 GEÇMİŞ TREND ANALİZİ — web araması ile 2020-2025 KSA ev tekstili patlamalarını bul
  const runHistory = async () => {
    setLoadingHistory(true);
    setHistoryError("");
    setHistoryResult("");
    setHistoryOpen(true);
    setTimeout(() => historyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);

    // Şu anki ilk 5 trendi paralel çizimi için referans olarak ver
    const top5 = filtered.slice(0, 5);
    const currentList = top5.map(t => `- ${t.name} (${t.category}, doygunluk: ${t.saturation}%, büyüme: +${t.velocity}%)`).join("\n");

    const prompt = `Sen Suudi Arabistan ev tekstili pazarında uzman bir trend tarihçisisin. Bugün 21 Mayıs 2026.

WEB ARAMASI YAP. Şu konularda araştır:
- "Saudi Arabia home textile trends 2020 2021 2022 2023 2024 2025"
- "TikTok bedding trend Saudi past"
- "Pinterest home decor trends Middle East"
- "Saudi interior design viral trends history"
- "Salla bestsellers history home"
- "Vision 2030 home decor"
- "Saudi wedding decor trends recent years"
- "Riyadh Season decor"

Son 5 yılda (2020-2025) Suudi Arabistan ev tekstili / dekor pazarında PATLAYAN ve YAYILAN 4-6 büyük trendi bul. Her biri için:
- Ne zaman ve neden patladı (kültürel/ekonomik tetikleyici)
- Ne kadar sürdü (yükseliş + zirve + iniş)
- Kim kazandı (hangi marka/kategori)
- Şimdiki hangi trendin habercisi/öncülü oldu

ŞU ANKİ AKTİF TRENDLER (paralel çizgi için):
${currentList}

TÜRKÇE yanıt verin. Format (tam olarak şu sıra):

GEÇMİŞ PATLAMA #1 — [Trend adı, yıl]
• Tetikleyici: [neden patladı, 1 cümle]
• Süre: [kaç ay/yıl sürdü, ne zaman zirve yaptı]
• Kazanan: [hangi marka/segment kazandı]
• Bugüne paralel: [şu anki hangi trende benziyor ve neden]

GEÇMİŞ PATLAMA #2 — [aynı format]
GEÇMİŞ PATLAMA #3 — [aynı format]
GEÇMİŞ PATLAMA #4 — [aynı format]

ÖRÜNTÜLER — Bu geçmiş patlamalardan çıkan 2-3 net örüntü (örn: "Suudi trendleri Vizyon 2030 sonrası ortalama 14 ay sürüyor", "Snapchat'te viral olan ürünler 3-4 ay sonra Salla'da satışa dönüşüyor")

ÖNÜMÜZDEKI 6-12 AY TAHMİNİ — Geçmiş örüntülere DAYALI olarak 3-4 spesifik tahmin yaz. Her tahmin için: "X trendi Y zamanda büyüyecek çünkü Z geçmişte böyle olmuştu". Spekülasyon değil, geçmiş data-bazlı çıkarım.

Web aramalarından gerçek kaynaklar göster (Vogue Arabia, Arab News, Salla blog, gibi).`;

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          messages: [{ role: "user", content: prompt }],
          tools: [{ type: "web_search_20250305", name: "web_search" }],
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message || "API hatası");
      const txt = (data.content || [])
        .map(b => b.type === "text" ? b.text : "")
        .filter(Boolean)
        .join("\n");
      setHistoryResult(txt || "(boş yanıt)");
    } catch (e) {
      setHistoryError("Geçmiş tarama başarısız: " + (e.message || "Bilinmeyen hata"));
    } finally {
      setLoadingHistory(false);
    }
  };

  // KV yardımcısı — Vercel KV'ye veri kaydet/oku
  const kvSet = async (key, value) => {
    try {
      await fetch('/api/kv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'set', key, value }),
      });
    } catch (e) { console.warn('KV set hata:', e); }
  };
  const kvGet = async (key) => {
    try {
      const res = await fetch(`/api/kv?action=get&key=${encodeURIComponent(key)}`);
      const data = await res.json();
      return data.value;
    } catch (e) { console.warn('KV get hata:', e); return null; }
  };

  const deployNiche = async () => {
    const v = niche.trim();
    setActiveNiche(v);
    if (v) await kvSet('user_niche', v);
  };

  const handleLogout = async () => {
    document.cookie = 'radar_auth=; Path=/; Max-Age=0';
    window.location.href = '/login';
  };

  // İlk yüklemede KV'den kalıcı veriyi getir
  useEffect(() => {
    (async () => {
      const savedNiche = await kvGet('user_niche');
      if (savedNiche && typeof savedNiche === 'string') {
        setNiche(savedNiche);
        setActiveNiche(savedNiche);
      }
      const savedTrends = await kvGet('live_trends');
      const savedRefresh = await kvGet('last_refresh');
      if (savedTrends && Array.isArray(savedTrends) && savedTrends.length > 0) {
        setLiveTrends(savedTrends);
        if (savedRefresh) setLastRefresh(new Date(savedRefresh));
      }
    })();
  }, []);

  // ==========================================================================
  // PARSED OUTPUTS
  // ==========================================================================
  const parsedBrief = useMemo(() => {
    if (!brief) return [];
    const labels = ["ÜRÜN", "HEDEF ALICI", "TEDARİK STRATEJİSİ", "ZAMANLAMA", "RİSK"];
    return parseBlocks(brief, labels);
  }, [brief]);

  const parsedCompare = useMemo(() => {
    if (!compareResult) return [];
    const labels = ["KAZANAN", "İKİNCİ SIRA", "ELE", "KARMA STRATEJİ"];
    return parseBlocks(compareResult, labels);
  }, [compareResult]);

  const parsedWeekly = useMemo(() => {
    if (!weeklyPlan) return [];
    const dayPattern = /(PAZARTESİ|SALI|ÇARŞAMBA|PERŞEMBE|CUMA|CUMARTESİ|PAZAR)\s+(\d{1,2}\s+\w+)\s*[—\-:]\s*([^\n]+)/gi;
    const out = [];
    let m;
    while ((m = dayPattern.exec(weeklyPlan)) !== null) {
      out.push({ day: m[1], date: m[2], action: m[3].trim() });
    }
    return out;
  }, [weeklyPlan]);

  const parsedEmail = useMemo(() => {
    if (!emailDraft) return null;
    const arMatch = emailDraft.match(/ARAPÇA SÜRÜM([\s\S]*?)(?=İNGİLİZCE SÜRÜM|$)/i);
    const enMatch = emailDraft.match(/İNGİLİZCE SÜRÜM([\s\S]*?)$/i);
    return { ar: arMatch?.[1]?.trim() || "", en: enMatch?.[1]?.trim() || "" };
  }, [emailDraft]);

  const parsedPrice = useMemo(() => {
    if (!priceResult) return [];
    const labels = ["ÖNERİLEN FİYAT", "REKABETÇİ ARALIK", "MARJ ANALİZİ", "SATIŞ ARGÜMANI"];
    return parseBlocks(priceResult, labels);
  }, [priceResult]);

  const briefIcon = {
    "ÜRÜN": "🧵", "HEDEF ALICI": "🎯", "TEDARİK STRATEJİSİ": "🌏", "ZAMANLAMA": "📅", "RİSK": "⚠️"
  };
  const compareIcon = {
    "KAZANAN": "🥇", "İKİNCİ SIRA": "🥈", "ELE": "🚫", "KARMA STRATEJİ": "♟️"
  };
  const priceIcon = {
    "ÖNERİLEN FİYAT": "💰", "REKABETÇİ ARALIK": "📊", "MARJ ANALİZİ": "📈", "SATIŞ ARGÜMANI": "💬"
  };

  return (
    <div className="tr-root">
      <style>{getStyle()}</style>

      <div className="tr-container">
        {/* TOP BAR */}
        <div className="tr-topbar">
          <div className="tr-logo">RADAR<span className="dot">.</span>SA · Ev Tekstili</div>
          <div className="tr-scan-info">
            <span className={`tr-pulse ${liveTrends ? "live" : ""}`}></span>
            {liveTrends && lastRefresh ? (
              <>
                <span style={{ color: "var(--accent-deep)", fontWeight: 600 }}>🟢 CANLI VERİ AKTİF</span>
                <span className="tr-divider">|</span>
                <span>Çekildi: <strong>{lastRefresh.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}</strong></span>
              </>
            ) : (
              <>
                <span style={{ color: "var(--ink-3)" }}>Demo veri</span>
                <span className="tr-divider">|</span>
                <span>Gerçek veri için sağdaki butona basın →</span>
              </>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              className="tr-refresh-btn"
              onClick={runRefresh}
              disabled={loadingRefresh}
              title="Web'den canlı Suudi pazar trendlerini çek"
            >
              {loadingRefresh ? (
                <><Loader2 size={14} className="spin"/> Taranıyor...</>
              ) : (
                <><Radio size={14}/> {liveTrends ? "Yeniden Tara" : "Canlı Veri Çek"}</>
              )}
            </button>
            <button
              onClick={handleLogout}
              title="Çıkış yap"
              style={{
                background: 'transparent',
                border: '1px solid #d8d2c2',
                borderRadius: 6,
                padding: '8px 10px',
                cursor: 'pointer',
                color: '#6c7368',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 12,
              }}
            >
              <LogOut size={13}/> Çıkış
            </button>
          </div>
        </div>

        {/* Canlı veri durum mesajı */}
        {(loadingRefresh || refreshError || (liveTrends && lastRefresh)) && (
          <div className={`tr-refresh-status ${refreshError ? "error" : liveTrends ? "success" : "loading"}`}>
            {loadingRefresh && (
              <>
                <Loader2 size={16} className="spin"/>
                <div>
                  <strong>Canlı tarama aktif:</strong> {refreshStep || "Suudi pazarı taranıyor..."}
                  <div className="tr-refresh-sub">TikTok MENA, Snapchat KSA, Salla, Noon, Google Trends — bu işlem 10-30 saniye sürer</div>
                </div>
              </>
            )}
            {!loadingRefresh && refreshError && (
              <>
                <AlertCircle size={16}/>
                <div>
                  <strong>Tarama başarısız:</strong> {refreshError}
                  <div className="tr-refresh-sub">Tekrar denemek için butona basın. Demo veriler aktif kalmaya devam ediyor.</div>
                </div>
              </>
            )}
            {!loadingRefresh && !refreshError && liveTrends && lastRefresh && (
              <>
                <CheckCircle2 size={16}/>
                <div>
                  <strong>{liveTrends.length} canlı trend çekildi</strong> — {lastRefresh.toLocaleString("tr-TR")}
                  <div className="tr-refresh-sub">Aşağıdaki tüm trendler web'den gerçek zamanlı çekildi. AI analizi yaparken bu veriler kullanılacak.</div>
                </div>
              </>
            )}
          </div>
        )}

        {/* WHAT IS THIS */}
        <div className="tr-explain">
          <Info size={24} />
          <div>
            <h3>Bu Araç Ne İşe Yarar?</h3>
            <p>
              Suudi Arabistan ev tekstili pazarında <strong>önümüzdeki 90 gün</strong> içinde
              hangi ürünlerin patlayacağını sizden önce görmenizi sağlar. Asya kaynaklarından
              (Çin, Hindistan, Pakistan, Bangladeş, Vietnam) ürün ithal edip KSA'ya satan
              distribütör/tüccar olarak; hangi ürünü hangi ülkeden tedarik edeceğinizi,
              kime satacağınızı ve ne zaman sipariş vereceğinizi AI sizin için analiz eder.
            </p>
            <p style={{ marginTop: 8, fontWeight: 600, color: "var(--accent-deep)" }}>
              🔴 <strong>"Canlı Veri Çek"</strong> butonuna basarak TikTok, Snapchat, Salla,
              Noon ve Google Trends'ten <strong>gerçek zamanlı</strong> Suudi pazar
              verilerini çekebilirsiniz.
            </p>
          </div>
        </div>

        {/* HERO */}
        <div className="tr-hero">
          <div className="tr-hero-kicker">
            <Radio size={14} /> Asya → Suudi Arabistan Ev Tekstili Distribütör Radarı · 12 saatlik tarama
          </div>
          <h1>
            Asya'dan tedarik et, <em>Suudi pazarında</em> rakiplerinden önce sat.
          </h1>
        </div>

        {/* AI TOOLS BAR */}
        <div className="tr-tools-bar">
          <div className="tr-tools-label">
            <Sparkles size={14}/> AI ARAÇLAR
          </div>
          <div className="tr-tools-grid">
            <button
              className={`tr-tool-btn ${compareMode ? "active" : ""}`}
              onClick={() => { setCompareMode(!compareMode); if (compareMode) setCompareSet([]); }}
            >
              <GitCompare size={18}/>
              <div>
                <div className="tt-title">Karşılaştırma Modu</div>
                <div className="tt-sub">{compareMode ? `${compareSet.length}/3 trend seçildi` : "2-3 trend seç, AI hangisi en iyi yatırım söylesin"}</div>
              </div>
            </button>

            <button className="tr-tool-btn" onClick={runWeekly}>
              <Calendar size={18}/>
              <div>
                <div className="tt-title">Haftalık Aksiyon Planı</div>
                <div className="tt-sub">7 gün için günü gününe ne yapmalıyım?</div>
              </div>
            </button>

            <button className="tr-tool-btn" onClick={() => setPriceOpen(!priceOpen)}>
              <Calculator size={18}/>
              <div>
                <div className="tt-title">Fiyat Hesaplayıcı</div>
                <div className="tt-sub">Kumaş + MOQ → KSA toptan SAR fiyat önerisi</div>
              </div>
            </button>

            <button
              className="tr-tool-btn"
              onClick={() => selected && runEmail()}
              disabled={!selected}
              title={!selected ? "Önce bir trend seçin" : ""}
            >
              <Mail size={18}/>
              <div>
                <div className="tt-title">Alıcı E-postası Yaz</div>
                <div className="tt-sub">{selected ? `${selected.name} için Ar+En outreach` : "Önce bir trend seç"}</div>
              </div>
            </button>

            <button className="tr-tool-btn" onClick={runHistory} disabled={loadingHistory}>
              <Radio size={18}/>
              <div>
                <div className="tt-title">Geçmiş Trend Analizi 🌐</div>
                <div className="tt-sub">{loadingHistory ? "Web taranıyor..." : "Son 5 yıl KSA patlamalarını web'den tara → tahmin çıkar"}</div>
              </div>
            </button>
          </div>
        </div>

        {/* PRICE CALCULATOR (toggle) */}
        {priceOpen && (
          <div className="tr-price-tool">
            <div className="tr-price-head">
              <h3><Calculator size={18}/> Fiyat Hesaplayıcı</h3>
              <button className="tr-x" onClick={() => setPriceOpen(false)}><X size={16}/></button>
            </div>
            <p className="tr-price-help">Ürün bilgilerinizi girin, AI size Suudi B2B pazarı için uygun SAR fiyatı önersin.</p>
            <div className="tr-price-grid">
              <div>
                <label>Ürün / Kumaş Tipi</label>
                <input value={priceFabric} onChange={e=>setPriceFabric(e.target.value)} placeholder="örn: 200 tel sateen pamuk çarşaf, 240x260cm" />
              </div>
              <div>
                <label>Min Sipariş Miktarı</label>
                <input value={priceMoq} onChange={e=>setPriceMoq(e.target.value)} placeholder="örn: 1000 adet veya 2000m" />
              </div>
              <div>
                <label>Hedef Marj % (opsiyonel)</label>
                <input value={priceMargin} onChange={e=>setPriceMargin(e.target.value)} placeholder="örn: 35" />
              </div>
            </div>
            <button className="tr-price-go" onClick={runPrice} disabled={loadingPrice || !priceFabric || !priceMoq}>
              {loadingPrice ? <><Loader2 className="spin" size={14}/> Hesaplanıyor...</> : <>Fiyat Öner →</>}
            </button>
            {parsedPrice.length > 0 && (
              <div className="tr-price-result">
                {parsedPrice.map((row, i) => (
                  <div key={i} className="tr-price-row">
                    <div className="tr-price-label">{priceIcon[row.label]} {row.label}</div>
                    <div className="tr-price-text">{row.text}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ERKEN UYARILAR — RADAR'DAN ÖNCE */}
        <div className="tr-section">
          <div className="tr-section-head">
            <Zap size={22} style={{ color: "var(--accent-deep)" }}/>
            <h2>Erken Uyarılar <span className="tr-muted-small">— Radar'a girmeden yakalanmış sinyaller</span></h2>
          </div>
          <p className="tr-section-help">
            Bu trendler henüz <strong>çok küçük bir kitleye</strong> ulaşmış ama <strong>aşırı hızlı büyüyor</strong>.
            Mainstream radar'a düşmeden önce yakalayanlar pazara <strong>4-6 ay önceden</strong> girer.
            En riskli ama en yüksek geri dönüşlü kategori.
          </p>
          <div className="tr-early-grid">
            {earlyEnriched.map((t) => (
              <div
                key={t.id}
                className={`tr-early-card ${selected?.id === t.id && !compareMode ? "selected" : ""}`}
                onClick={() => runBrief(t)}
              >
                <div className="tr-early-glow"></div>
                <div className="tr-early-top">
                  <span className="tr-early-pill"><Zap size={11}/> ÖN-SİNYAL</span>
                  <span className="tr-early-ago">{t.caught_ago}</span>
                </div>
                <h4>
                  {t.name}
                  {t.nameAr && <span className="tr-early-name-ar">{t.nameAr}</span>}
                </h4>
                <div className="tr-early-stats">
                  <div className="tr-early-stat">
                    <div className="ts-label">Büyüme</div>
                    <div className="ts-value up">+{t.velocity}%</div>
                  </div>
                  <div className="tr-early-stat">
                    <div className="ts-label">Kitle (henüz)</div>
                    <div className="ts-value">{t.audience}</div>
                  </div>
                  <div className="tr-early-stat">
                    <div className="ts-label">Süre</div>
                    <div className="ts-value">{monthsFromDays(t.window)}</div>
                  </div>
                </div>
                <div className="tr-early-cta">
                  AI ile incele <ArrowRight size={13}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SON 12 SAATTE YAKALANANLAR */}
        <div className="tr-section">
          <div className="tr-section-head">
            <Radio size={22} style={{ color: "var(--accent-deep)" }}/>
            <h2>Son 12 Saatte Yakalananlar <span className="tr-muted-small">— bu döngüde radar'a giren yeni trendler</span></h2>
          </div>
          <div className="tr-recent-grid">
            {recentlyCaught.length === 0 ? (
              <div className="tr-recent-empty">
                <Info size={18}/>
                <div>
                  <strong>Henüz son 12 saatte yakalanan trend yok.</strong>
                  <div style={{ fontSize: 13, marginTop: 4, opacity: 0.75 }}>
                    Üstteki "Canlı Veri Çek" butonuna basarak yeni taramayı başlatabilirsiniz.
                  </div>
                </div>
              </div>
            ) : recentlyCaught.map(t => (
              <div
                key={t.id}
                className={`tr-recent-card ${selected?.id === t.id && !compareMode ? "selected" : ""}`}
                onClick={() => runBrief(t)}
              >
                <span className="tr-new-badge">YENİ · son taramada</span>
                <h4>
                  {t.name}
                  {t.nameAr && <span className="tr-recent-name-ar">{t.nameAr}</span>}
                </h4>
                <div className="tr-recent-meta">
                  {CATEGORIES.find(c=>c.key===t.category)?.label} · {t.season} · fırsat puanı <strong>{t.horizon}</strong>
                </div>
                <div className="tr-recent-cta">
                  AI ile incele <ArrowRight size={13}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* STEP 1: PROFILE */}
        <div className="tr-section">
          <div className="tr-section-head">
            <div className="tr-step">1</div>
            <h2>Firmanızı Tanıtın</h2>
          </div>
          <p className="tr-section-help">
            AI'ın tahminleri size özel hale getirmesi için işletmenizi 1-2 cümleyle anlatın.
            Zorunlu değil ama önerilir.
          </p>
          <div className="tr-profile">
            <div className="tr-profile-row">
              <input
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="Örn: İstanbul merkezli distribütör, Çin+Hindistan'dan ithal ediyorum, Salla DTC butiklere satıyorum"
                onKeyDown={(e) => e.key === "Enter" && deployNiche()}
              />
              <button onClick={deployNiche}>Kaydet</button>
            </div>
            {activeNiche && (
              <div className="tr-profile-saved">
                <CheckCircle2 size={16} /> Profil aktif: <strong>{activeNiche}</strong>
              </div>
            )}
          </div>
        </div>

        {/* STEP 2: FILTERS */}
        <div className="tr-section">
          <div className="tr-section-head">
            <div className="tr-step">2</div>
            <h2>Kategori Seçin</h2>
          </div>
          <p className="tr-section-help">
            Varsayılan sıralama <strong>3 Ay Fırsat Puanı</strong>'na göre — 90 günde
            en çok kazandıracaklar üstte.
          </p>
          <div className="tr-filters">
            <div className="tr-chips">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  className={`tr-chip ${category === c.key ? "active" : ""}`}
                  onClick={() => setCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <div className="tr-sort-wrap">
              <span>Sırala:</span>
              <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
                {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* STEP 3: TREND CARDS */}
        <div className="tr-section">
          <div className="tr-section-head">
            <div className="tr-step">3</div>
            <h2>Trendleri İnceleyin — {filtered.length} tane</h2>
          </div>
          <p className="tr-section-help">
            {compareMode
              ? `🔥 Karşılaştırma modu açık. 2-3 trende tıklayın, sonra alttaki butona basın.`
              : `Bir karta tıklayın — AI sizin için detaylı analiz hazırlasın.`}
          </p>
          <div className="tr-cards">
            {filtered.map((t, i) => {
              const kind = statusKind(t.saturation);
              const accentColor =
                kind === "fresh" || kind === "rising" ? "var(--accent)" :
                kind === "peak" ? "var(--amber)" : "var(--red)";
              const isInCompare = compareSet.find(c => c.id === t.id);
              const isSel = selected?.id === t.id && !compareMode;
              return (
                <div
                  key={t.id}
                  className={`tr-card ${isSel ? "selected" : ""} ${isInCompare ? "in-compare" : ""}`}
                  style={{ "--card-accent": accentColor }}
                  onClick={() => runBrief(t)}
                >
                  <div className="tr-card-top">
                    <span className={`tr-status-pill ${kind}`}>
                      {kind === "fresh" || kind === "rising" ? <Leaf size={12}/> : <Flame size={12}/>}
                      {statusLabel(t.saturation)}
                    </span>
                    <div className="tr-card-top-right">
                      {t.isLive && <span className="tr-live-mini">🟢 CANLI</span>}
                      {t.caughtRecently && !t.isLive && <span className="tr-new-mini">YENİ</span>}
                      {compareMode && (
                        <div className={`tr-checkbox ${isInCompare ? "checked" : ""}`}>
                          {isInCompare && <CheckCircle2 size={14}/>}
                        </div>
                      )}
                      <span className="tr-card-rank">#{String(i + 1).padStart(2, "0")}</span>
                    </div>
                  </div>

                  <h3>
                    {t.name}
                    {t.nameAr && <span className="tr-card-name-ar">{t.nameAr}</span>}
                  </h3>

                  {t.evidence && (
                    <div className="tr-evidence">
                      <span className="tr-evidence-label">🔍 Web kanıtı:</span>
                      <span className="tr-evidence-text">{t.evidence}</span>
                    </div>
                  )}

                  <div className="tr-card-meta">
                    <span>{CATEGORIES.find(c => c.key === t.category)?.label || t.category}</span>
                    <span className="dot">•</span>
                    <span>{t.platforms.slice(0, 2).join(" + ")}</span>
                    {t.season !== "—" && <span className="tr-season-pill">{t.season}</span>}
                  </div>

                  {/* Sparkline */}
                  <div className="tr-spark">
                    <svg viewBox="0 0 120 36" preserveAspectRatio="none" className="tr-spark-svg">
                      <defs>
                        <linearGradient id={`spark-${t.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%"   stopColor={accentColor} stopOpacity="0.4" />
                          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={sparklinePath(t) + ` L 120 36 L 0 36 Z`} fill={`url(#spark-${t.id})`} />
                      <path d={sparklinePath(t)} fill="none" stroke={accentColor} strokeWidth="1.5"/>
                    </svg>
                    <div className="tr-spark-label">son 30 gün eğilim</div>
                  </div>

                  <div className="tr-card-stats">
                    <div className={`tr-stat-line ${t.velocity >= 0 ? "up" : "down"}`}>
                      <TrendingUp size={15}/>
                      <span>30 günde <strong>{t.velocity >= 0 ? "+" : ""}{t.velocity}%</strong></span>
                    </div>
                    <div className="tr-stat-line">
                      <Users size={15}/>
                      <span>KSA kitle: <strong>{t.audience}</strong></span>
                    </div>
                    <div className="tr-stat-line">
                      <Clock size={15}/>
                      <span>Büyüme süresi: <strong>{monthsFromDays(t.window)}</strong></span>
                    </div>
                  </div>

                  <div className="tr-card-bottom-stats">
                    <div>
                      <div className="cbs-label">Tahmini aylık satış (KSA)</div>
                      <div className="cbs-value">{t.est_monthly_units?.toLocaleString('tr-TR')} adet</div>
                    </div>
                    <div>
                      <div className="cbs-label">Önerilen test MOQ</div>
                      <div className="cbs-value">{t.suggested_moq}</div>
                    </div>
                    <div>
                      <div className="cbs-label">Perakende fiyat (KSA)</div>
                      <div className="cbs-value">{t.retail_price_sar?.[0]}-{t.retail_price_sar?.[1]} SAR</div>
                    </div>
                  </div>

                  <div className="tr-card-score">
                    <span className="tr-card-score-label">3 Ay Fırsat Puanı</span>
                    <span className="tr-card-score-value">{t.horizon}<span className="out"> / 100</span></span>
                  </div>

                  <div className="tr-card-cta">
                    {compareMode ? (isInCompare ? "Karşılaştırmadan çıkar" : "Karşılaştırmaya ekle") : "AI ile detaylı incele"} <ArrowRight size={16}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COMPARE FLOATING BAR */}
        {compareMode && compareSet.length > 0 && (
          <div className="tr-compare-floating">
            <div>
              <strong>{compareSet.length}</strong> trend seçildi
              <span className="tr-compare-names">
                {compareSet.map(t => t.name).join(" · ")}
              </span>
            </div>
            <div className="tr-compare-actions">
              <button className="tr-btn-ghost" onClick={() => setCompareSet([])}>Temizle</button>
              <button
                className="tr-btn-primary"
                onClick={runCompare}
                disabled={compareSet.length < 2 || loadingCompare}
              >
                {loadingCompare ? <><Loader2 size={14} className="spin"/> Karşılaştırılıyor...</> : <>AI ile Karşılaştır →</>}
              </button>
            </div>
          </div>
        )}

        {/* COMPARE RESULT */}
        <div ref={compareRef}>
          {parsedCompare.length > 0 && (
            <div className="tr-analysis tr-compare-result">
              <div className="tr-analysis-eyebrow">
                <GitCompare size={12}/> AI KARŞILAŞTIRMA SONUCU
              </div>
              <h3 className="tr-analysis-title">
                {compareSet.length} trend arasından AI tavsiyesi
              </h3>
              <div className="tr-brief" style={{ marginTop: 18 }}>
                {parsedCompare.map((row, i) => (
                  <div key={i} className="tr-brief-row">
                    <div className="tr-brief-label">
                      <span style={{ fontSize: 20 }}>{compareIcon[row.label]}</span>
                      {row.label}
                    </div>
                    <div className="tr-brief-text">{row.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI ANALYSIS */}
        <div ref={analysisRef}>
          {selected && !compareMode && (
            <div className="tr-analysis">
              <div className="tr-analysis-head">
                <div>
                  <div className="tr-analysis-eyebrow">
                    <Sparkles size={12}/> AI PAZAR ANALİZİ
                  </div>
                  <h3 className="tr-analysis-title">
                    {selected.name}
                    {selected.nameAr && <span className="tr-analysis-title-ar">{selected.nameAr}</span>}
                  </h3>
                  <div className="tr-analysis-sub">
                    {CATEGORIES.find(c => c.key === selected.category)?.label || selected.category} ·
                    {selected.season !== "—" ? ` ${selected.season} · ` : " "}
                    {selected.platforms.join(", ")}
                  </div>
                </div>
                <div className="tr-quick">
                  <div className="tr-quick-cell"><div className="tr-quick-label">FIRSAT</div><div className="tr-quick-value fresh">{horizonScore(selected)}</div></div>
                  <div className="tr-quick-cell"><div className="tr-quick-label">BÜYÜME</div><div className={`tr-quick-value ${selected.velocity >= 0 ? "fresh" : "down"}`}>{selected.velocity >= 0 ? "+" : ""}{selected.velocity}%</div></div>
                  <div className="tr-quick-cell"><div className="tr-quick-label">DURUM</div><div className={`tr-quick-value ${statusKind(selected.saturation)}`}>{statusLabel(selected.saturation)}</div></div>
                  <div className="tr-quick-cell"><div className="tr-quick-label">SÜRE</div><div className="tr-quick-value">{monthsFromDays(selected.window)}</div></div>
                </div>
              </div>

              {loadingBrief && (
                <div className="tr-loading">
                  <Loader2 size={18} className="spin" />
                  Suudi Arabistan ev tekstili analizi hazırlanıyor...
                </div>
              )}

              {briefError && <div className="tr-error">⚠ {briefError}</div>}

              {!loadingBrief && parsedBrief.length > 0 && (
                <>
                  <div className="tr-brief">
                    {parsedBrief.map((row, i) => (
                      <div key={i} className="tr-brief-row">
                        <div className="tr-brief-label">
                          <span style={{ fontSize: 20 }}>{briefIcon[row.label]}</span>
                          {row.label}
                        </div>
                        <div className="tr-brief-text">{row.text}</div>
                      </div>
                    ))}
                  </div>

                  <div className="tr-followup">
                    <button className="tr-btn-secondary" onClick={runEmail} disabled={loadingEmail}>
                      {loadingEmail ? <><Loader2 size={14} className="spin"/> E-posta yazılıyor...</> : <><Mail size={14}/> Suudi alıcıya outreach e-postası yaz</>}
                    </button>
                  </div>

                  {parsedEmail && (parsedEmail.ar || parsedEmail.en) && (
                    <div className="tr-email-result">
                      <h4><Mail size={16}/> Outreach E-postası Taslakları</h4>
                      <div className="tr-email-grid">
                        <div className="tr-email-block">
                          <div className="tr-email-flag">🇸🇦 ARAPÇA SÜRÜM</div>
                          <pre>{parsedEmail.ar}</pre>
                        </div>
                        <div className="tr-email-block">
                          <div className="tr-email-flag">🇬🇧 İNGİLİZCE SÜRÜM</div>
                          <pre>{parsedEmail.en}</pre>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {!loadingBrief && !parsedBrief.length && brief && (
                <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6, fontSize: 15 }}>{brief}</div>
              )}
            </div>
          )}
        </div>

        {/* WEEKLY PLAN */}
        <div ref={weeklyRef}>
          {weeklyOpen && (
            <div className="tr-analysis tr-weekly">
              <div className="tr-analysis-head" style={{ alignItems: "center" }}>
                <div>
                  <div className="tr-analysis-eyebrow"><Calendar size={12}/> AI HAFTALIK AKSİYON PLANI</div>
                  <h3 className="tr-analysis-title">Bu Hafta Ne Yapmalıyım?</h3>
                  <div className="tr-analysis-sub">22-28 Mayıs · seçili kategori: {CATEGORIES.find(c => c.key === category)?.label}</div>
                </div>
                <button className="tr-x" onClick={() => { setWeeklyOpen(false); setWeeklyPlan(""); }}><X size={16}/></button>
              </div>
              {loadingWeekly && <div className="tr-loading"><Loader2 size={18} className="spin"/> Plan hazırlanıyor...</div>}
              {parsedWeekly.length > 0 && (
                <div className="tr-weekly-list">
                  {parsedWeekly.map((d, i) => (
                    <div key={i} className="tr-weekly-day">
                      <div className="tr-weekly-date">
                        <div className="td-day">{d.day}</div>
                        <div className="td-date">{d.date}</div>
                      </div>
                      <div className="tr-weekly-action">{d.action}</div>
                    </div>
                  ))}
                </div>
              )}
              {!loadingWeekly && !parsedWeekly.length && weeklyPlan && (
                <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.7, fontSize: 15 }}>{weeklyPlan}</div>
              )}
            </div>
          )}
        </div>

        {/* HISTORY RESULT */}
        <div ref={historyRef}>
          {historyOpen && (
            <div className="tr-analysis tr-history">
              <div className="tr-analysis-head" style={{ alignItems: "center" }}>
                <div>
                  <div className="tr-analysis-eyebrow"><Radio size={12}/> GEÇMİŞ TREND ANALİZİ · WEB ARAMASI</div>
                  <h3 className="tr-analysis-title">Son 5 Yıl KSA Ev Tekstili Patlamaları</h3>
                  <div className="tr-analysis-sub">Geçmiş örüntülerden ileri tahminler · Claude web'den canlı araştırıyor</div>
                </div>
                <button className="tr-x" onClick={() => { setHistoryOpen(false); setHistoryResult(""); }}><X size={16}/></button>
              </div>
              {loadingHistory && (
                <div className="tr-loading">
                  <Loader2 size={18} className="spin"/>
                  Geçmiş 5 yıl Suudi pazarı taranıyor (15-40 saniye)...
                </div>
              )}
              {historyError && <div className="tr-error">⚠ {historyError}</div>}
              {!loadingHistory && !historyError && historyResult && (
                <div className="tr-history-content">
                  {historyResult.split('\n').map((line, i) => {
                    const trimmed = line.trim();
                    if (!trimmed) return null;
                    if (/^GEÇMİŞ PATLAMA #\d+/i.test(trimmed)) {
                      return <h4 key={i} className="tr-hist-h">{trimmed}</h4>;
                    }
                    if (/^ÖRÜNTÜLER/i.test(trimmed) || /^ÖNÜMÜZDEKI/i.test(trimmed) || /^ÖNÜMÜZDEKİ/i.test(trimmed)) {
                      return <h4 key={i} className="tr-hist-h tr-hist-h-section">{trimmed}</h4>;
                    }
                    if (trimmed.startsWith('•')) {
                      return <div key={i} className="tr-hist-bullet">{trimmed}</div>;
                    }
                    return <p key={i} className="tr-hist-p">{trimmed}</p>;
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RADAR VIEW */}
        <div className="tr-section">
          <div className="tr-section-head">
            <div className="tr-step" style={{ background: "var(--ink-3)" }}>4</div>
            <h2>Tüm Trendleri Tek Bakışta Gör <span className="tr-muted-small">— opsiyonel grafik görünüm</span></h2>
          </div>
          <div className="tr-radar-wrap">
            <div className="tr-radar-svg-wrap">
              <Radar trends={filtered} selected={selected} onPick={runBrief} />
            </div>
            <div className="tr-radar-help">
              <h4>Grafik Nasıl Okunur?</h4>
              <p><strong>Sağa →</strong> daha karlı pazarlar. <strong>↑ Yukarı</strong> daha viral.</p>
              <p><strong>Nokta boyutu</strong> Fırsat Puanı'nı gösterir.</p>
              <div className="tr-radar-legend">
                <div className="tr-radar-legend-item"><div className="tr-radar-legend-dot" style={{background:"#22a06b"}}></div>Yeni Fırsat — şimdi al</div>
                <div className="tr-radar-legend-item"><div className="tr-radar-legend-dot" style={{background:"#b97a1c"}}></div>Zirvede — dikkat</div>
                <div className="tr-radar-legend-item"><div className="tr-radar-legend-dot" style={{background:"#a23b3b"}}></div>Doymuş — geçme</div>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="tr-footer">
          <span>RADAR.SA · v1.0 · Asya → KSA Distribütör Sürümü · Türkçe</span>
          <span>Veri kaynakları: TikTok MENA · Snapchat KSA · Salla · Noon · Google Trends · Pinterest</span>
          <span>{liveTrends && lastRefresh ? `Son canlı tarama: ${lastRefresh.toLocaleTimeString("tr-TR")}` : "Demo veriler — canlıya geçmek için yukarıdaki butona basın"}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// HELPERS
// ============================================================================
function parseBlocks(text, labels) {
  if (!text) return [];
  const out = [];
  for (let i = 0; i < labels.length; i++) {
    const lbl = labels[i];
    const next = labels[i + 1];
    const escLbl = lbl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = next
      ? new RegExp(`${escLbl}[^\\n]*?[—\\-:]\\s*([\\s\\S]*?)(?=\\n\\s*${next.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, "i")
      : new RegExp(`${escLbl}[^\\n]*?[—\\-:]\\s*([\\s\\S]*?)$`, "i");
    const m = text.match(pattern);
    if (m) out.push({ label: lbl, text: m[1].trim().replace(/\s+/g, ' ') });
  }
  return out;
}

// ============================================================================
// RADAR SVG
// ============================================================================
function Radar({ trends, selected, onPick }) {
  const W = 520, H = 520;
  const padL = 56, padR = 24, padT = 24, padB = 60;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const snapDown = (v) => Math.max(0, Math.floor((v - 5) / 5) * 5);
  const snapUp   = (v) => Math.min(100, Math.ceil((v + 5) / 5) * 5);

  const safe = trends.length ? trends : [{ commercial: 50, virality: 50, horizon: 50, saturation: 30 }];
  const xs = safe.map(t => t.commercial);
  const ys = safe.map(t => t.virality);
  const xMin = snapDown(Math.min(...xs));
  const xMax = snapUp(Math.max(...xs));
  const yMin = snapDown(Math.min(...ys));
  const yMax = snapUp(Math.max(...ys));

  const xPos = (v) => padL + ((v - xMin) / Math.max(1, (xMax - xMin))) * plotW;
  const yPos = (v) => padT + plotH - ((v - yMin) / Math.max(1, (yMax - yMin))) * plotH;
  const midX = Math.round((xMin + xMax) / 2);
  const midY = Math.round((yMin + yMax) / 2);
  const tickX = [xMin, midX, xMax];
  const tickY = [yMin, midY, yMax];

  const cxPlot = padL + plotW / 2, cyPlot = padT + plotH / 2;
  const sweepR = Math.min(plotW, plotH) / 2;
  const dotColor = (s) => s < 30 ? "#22a06b" : s < 55 ? "#3fb47a" : s < 75 ? "#b97a1c" : "#a23b3b";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="tr-radar-svg">
      <defs>
        <radialGradient id="radarBg" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#f0eadb" stopOpacity="0.9"/>
          <stop offset="100%" stopColor="#faf6ec" stopOpacity="0.3"/>
        </radialGradient>
        <linearGradient id="sweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2d6e3e" stopOpacity="0"/>
          <stop offset="100%" stopColor="#2d6e3e" stopOpacity="0.18"/>
        </linearGradient>
        <clipPath id="plotClip"><rect x={padL} y={padT} width={plotW} height={plotH}/></clipPath>
      </defs>
      <rect x={padL} y={padT} width={plotW} height={plotH} fill="url(#radarBg)" stroke="#d8d2c2" strokeWidth="1"/>
      <line x1={xPos(midX)} y1={padT} x2={xPos(midX)} y2={padT + plotH} stroke="#e8e3d2" strokeDasharray="2 4"/>
      <line x1={padL} y1={yPos(midY)} x2={padL + plotW} y2={yPos(midY)} stroke="#e8e3d2" strokeDasharray="2 4"/>

      <g clipPath="url(#plotClip)">
        <g className="tr-sweep" style={{ transformOrigin: `${cxPlot}px ${cyPlot}px` }}>
          <path d={`M ${cxPlot} ${cyPlot} L ${cxPlot} ${cyPlot - sweepR} A ${sweepR} ${sweepR} 0 0 1 ${cxPlot + sweepR * Math.sin(Math.PI / 4)} ${cyPlot - sweepR * Math.cos(Math.PI / 4)} Z`} fill="url(#sweepGrad)"/>
          <line x1={cxPlot} y1={cyPlot} x2={cxPlot} y2={cyPlot - sweepR} stroke="#2d6e3e" strokeWidth="1" opacity="0.35"/>
        </g>
      </g>

      {tickX.map(v => (
        <g key={`tx-${v}`}>
          <line x1={xPos(v)} y1={padT + plotH} x2={xPos(v)} y2={padT + plotH + 4} stroke="#d8d2c2"/>
          <text x={xPos(v)} y={padT + plotH + 18} textAnchor="middle" className="tr-radar-tick">{v}</text>
        </g>
      ))}
      {tickY.map(v => (
        <g key={`ty-${v}`}>
          <line x1={padL - 4} y1={yPos(v)} x2={padL} y2={yPos(v)} stroke="#d8d2c2"/>
          <text x={padL - 8} y={yPos(v) + 3} textAnchor="end" className="tr-radar-tick">{v}</text>
        </g>
      ))}
      <text x={padL + plotW / 2} y={H - 18} textAnchor="middle" className="tr-radar-axis-title">Ticari Değer  →</text>
      <text x={18} y={padT + plotH / 2} textAnchor="middle" transform={`rotate(-90, 18, ${padT + plotH / 2})`} className="tr-radar-axis-title">↑  Viral Etki</text>

      {trends.map((t) => {
        const x = xPos(t.commercial), y = yPos(t.virality);
        const r = 5 + (t.horizon || 50) * 0.10;
        const color = dotColor(t.saturation);
        const isSel = selected?.id === t.id;
        return (
          <g key={t.id} style={{ cursor: "pointer" }} onClick={() => onPick(t)}>
            <circle cx={x} cy={y} r={r + 6} fill={color} opacity="0.18"/>
            <circle cx={x} cy={y} r={r} fill={color} stroke={isSel ? "#1f5230" : "white"} strokeWidth={isSel ? 2.5 : 1.5}/>
            {isSel && <text x={x + r + 8} y={y + 4} className="tr-radar-dot-label">{t.name}</text>}
          </g>
        );
      })}
    </svg>
  );
}

// ============================================================================
// STYLE
// ============================================================================
function getStyle() { return `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap');

.tr-root {
  --bg: #faf6ec; --bg-alt: #f0eadb; --card: #ffffff;
  --ink: #1a2520; --ink-2: #4a5650; --ink-3: #8a8f88;
  --line: #d8d2c2; --line-soft: #e8e3d2;
  --accent: #2d6e3e; --accent-soft: #d1e6d7; --accent-deep: #1f5230;
  --amber: #b97a1c; --amber-soft: #f3e1c0;
  --red: #a23b3b; --red-soft: #ecd0d0;
  --sans: 'DM Sans', system-ui, sans-serif;
  --mono: 'DM Mono', ui-monospace, monospace;
  font-family: var(--sans); color: var(--ink); background: var(--bg);
  min-height: 100vh; padding: 16px; font-size: 15px; line-height: 1.5;
}
@media (max-width: 600px) {
  .tr-root { padding: 10px; font-size: 14px; }
  .tr-topbar { flex-direction: column; align-items: stretch !important; gap: 8px; padding: 10px 14px; }
  .tr-hero { padding: 24px 6px 16px !important; }
  .tr-hero h1 { font-size: 22px !important; }
  .tr-section h2 { font-size: 17px !important; }
  .tr-section-help { margin-left: 0 !important; }
  .tr-cards { grid-template-columns: 1fr !important; }
  .tr-early-grid { grid-template-columns: 1fr !important; }
  .tr-recent-grid { grid-template-columns: 1fr !important; }
  .tr-tools-grid { grid-template-columns: 1fr !important; }
  .tr-analysis { padding: 16px !important; }
  .tr-analysis-title { font-size: 20px !important; }
  .tr-card { padding: 14px !important; }
}
.tr-container { max-width: 1240px; margin: 0 auto; }

.tr-topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 18px; background: var(--card); border: 1px solid var(--line); border-radius: 6px;
  gap: 12px; flex-wrap: wrap;
}
.tr-logo { font-weight: 700; font-size: 16px; letter-spacing: 0.02em; }
.tr-logo .dot { color: var(--accent); }
.tr-scan-info {
  font-family: var(--mono); font-size: 12px; color: var(--ink-2);
  display: inline-flex; align-items: center; gap: 10px; flex-wrap: wrap;
}
.tr-scan-info strong { color: var(--ink); font-weight: 600; }
.tr-divider { color: var(--line); }
.tr-pulse {
  display: inline-block; width: 8px; height: 8px; border-radius: 50%;
  background: var(--accent); box-shadow: 0 0 8px var(--accent);
  animation: pulse 1.8s ease-in-out infinite;
}
.tr-pulse.live {
  background: #e74c3c; box-shadow: 0 0 12px #e74c3c;
  animation: pulse 1s ease-in-out infinite;
}
@keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.7); } }
@keyframes sweep-rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.tr-sweep { animation: sweep-rotate 5s linear infinite; }

/* CANLI VERİ BUTONU */
.tr-refresh-btn {
  background: linear-gradient(135deg, var(--accent) 0%, var(--accent-deep) 100%);
  color: white; border: none; padding: 10px 18px; border-radius: 6px;
  font: inherit; font-weight: 600; font-size: 13px; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px;
  box-shadow: 0 2px 8px rgba(45,110,62,0.25);
  transition: all 0.15s;
}
.tr-refresh-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(45,110,62,0.35);
}
.tr-refresh-btn:disabled { opacity: 0.7; cursor: not-allowed; }

/* CANLI VERİ STATUS BAR */
.tr-refresh-status {
  margin-top: 12px; padding: 14px 18px; border-radius: 8px;
  display: flex; gap: 12px; align-items: flex-start;
  font-size: 14px; line-height: 1.5;
  border: 1px solid;
}
.tr-refresh-status.loading {
  background: #fff8e7; border-color: #d4a017; color: #6b4f0a;
}
.tr-refresh-status.success {
  background: var(--accent-soft); border-color: var(--accent); color: var(--accent-deep);
}
.tr-refresh-status.error {
  background: var(--red-soft); border-color: var(--red); color: var(--red);
}
.tr-refresh-status svg { flex-shrink: 0; margin-top: 2px; }
.tr-refresh-status .spin { animation: spin 0.8s linear infinite; }
.tr-refresh-sub {
  font-size: 12px; opacity: 0.8; margin-top: 4px; font-weight: normal;
}

/* CANLI VERİ BADGE (karta) */
.tr-live-mini {
  font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  color: white; letter-spacing: 0.06em;
  box-shadow: 0 0 8px rgba(231,76,60,0.4);
  animation: pulse 2s ease-in-out infinite;
}

/* KANIT KUTUSU (kartta) */
.tr-evidence {
  background: #fffae6; border-left: 3px solid #d4a017;
  padding: 8px 10px; border-radius: 4px;
  font-size: 12.5px; color: #5c4408; line-height: 1.4;
}
.tr-evidence-label { font-weight: 700; margin-right: 6px; }
.tr-evidence-text { font-style: italic; }

/* ARAPÇA İSİMLER */
.tr-card-name-ar {
  display: block;
  font-family: 'Noto Sans Arabic', 'Segoe UI', system-ui, sans-serif;
  font-size: 15px; font-weight: 500;
  color: var(--ink-2); margin-top: 4px; line-height: 1.4;
  direction: rtl; text-align: right; unicode-bidi: embed;
}
.tr-early-name-ar {
  display: block;
  font-family: 'Noto Sans Arabic', 'Segoe UI', system-ui, sans-serif;
  font-size: 13px; color: var(--ink-2); margin-top: 3px;
  direction: rtl; text-align: right; line-height: 1.3;
}
.tr-recent-name-ar {
  display: block;
  font-family: 'Noto Sans Arabic', 'Segoe UI', system-ui, sans-serif;
  font-size: 13px; color: var(--ink-2); margin-top: 3px;
  direction: rtl; text-align: right; line-height: 1.3;
}
.tr-recent-card:hover .tr-recent-name-ar { color: rgba(255,255,255,0.9); }
.tr-analysis-title-ar {
  display: block;
  font-family: 'Noto Sans Arabic', 'Segoe UI', system-ui, sans-serif;
  font-size: 20px; font-weight: 500;
  color: var(--ink-2); margin-top: 6px; line-height: 1.4;
  direction: rtl; text-align: right;
}

.tr-explain {
  margin-top: 16px; background: var(--accent-soft); border: 1px solid var(--accent);
  border-radius: 8px; padding: 20px 24px;
  display: grid; grid-template-columns: 32px 1fr; gap: 16px; align-items: start;
}
.tr-explain svg { color: var(--accent-deep); margin-top: 2px; }
.tr-explain h3 { margin: 0 0 6px; font-size: 17px; font-weight: 700; color: var(--accent-deep); }
.tr-explain p { margin: 0; font-size: 14.5px; line-height: 1.6; }

.tr-hero { padding: 36px 8px 24px; }
.tr-hero-kicker {
  font-family: var(--mono); font-size: 11px; color: var(--accent-deep);
  letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 12px;
  display: inline-flex; align-items: center; gap: 8px;
}
.tr-hero h1 {
  font-weight: 700; font-size: clamp(26px, 4vw, 40px);
  line-height: 1.15; margin: 0; max-width: 820px;
}
.tr-hero h1 em {
  font-style: normal; color: var(--accent-deep);
  background: linear-gradient(transparent 60%, var(--accent-soft) 60%);
  padding: 0 4px;
}

.tr-tools-bar {
  margin-top: 24px; background: var(--card); border: 1px solid var(--line);
  border-radius: 10px; padding: 16px 20px;
}
.tr-tools-label {
  font-family: var(--mono); font-size: 11px; color: var(--accent-deep);
  letter-spacing: 0.14em; text-transform: uppercase; font-weight: 600;
  display: inline-flex; align-items: center; gap: 6px; margin-bottom: 14px;
}
.tr-tools-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 10px;
}
.tr-tool-btn {
  display: flex; gap: 12px; align-items: flex-start;
  background: var(--bg); border: 1px solid var(--line);
  border-radius: 8px; padding: 14px; text-align: left; cursor: pointer;
  transition: all 0.15s; font: inherit; color: var(--ink);
}
.tr-tool-btn:hover:not(:disabled) {
  border-color: var(--accent); background: var(--accent-soft);
  transform: translateY(-1px);
}
.tr-tool-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.tr-tool-btn.active { background: var(--accent); color: white; border-color: var(--accent-deep); }
.tr-tool-btn.active .tt-sub { color: rgba(255,255,255,0.85); }
.tr-tool-btn svg { color: var(--accent-deep); flex-shrink: 0; margin-top: 2px; }
.tr-tool-btn.active svg { color: white; }
.tt-title { font-weight: 600; font-size: 14px; margin-bottom: 2px; }
.tt-sub { font-size: 12px; color: var(--ink-3); line-height: 1.4; }

.tr-price-tool {
  margin-top: 14px; background: var(--card); border: 2px solid var(--accent);
  border-radius: 10px; padding: 22px;
}
.tr-price-head { display: flex; justify-content: space-between; align-items: center; }
.tr-price-head h3 {
  margin: 0; font-size: 18px; font-weight: 700;
  display: flex; align-items: center; gap: 8px;
}
.tr-x {
  background: transparent; border: none; cursor: pointer; color: var(--ink-3);
  padding: 4px; border-radius: 4px;
}
.tr-x:hover { background: var(--bg-alt); color: var(--ink); }
.tr-price-help { color: var(--ink-2); font-size: 14px; margin: 8px 0 16px; }
.tr-price-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;
}
.tr-price-grid label { display: block; font-size: 12px; color: var(--ink-2); margin-bottom: 6px; font-weight: 500; }
.tr-price-grid input {
  width: 100%; padding: 10px 12px; border: 1px solid var(--line); border-radius: 6px;
  font: inherit; background: var(--bg); outline: none;
}
.tr-price-grid input:focus { border-color: var(--accent); }
.tr-price-go {
  margin-top: 14px; background: var(--accent); color: white; border: none;
  padding: 12px 24px; border-radius: 6px; font-weight: 600; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px;
}
.tr-price-go:hover:not(:disabled) { background: var(--accent-deep); }
.tr-price-go:disabled { opacity: 0.5; cursor: not-allowed; }
.tr-price-result { margin-top: 18px; }
.tr-price-row {
  padding: 14px 0; border-top: 1px solid var(--line-soft);
  display: grid; grid-template-columns: 200px 1fr; gap: 16px; align-items: baseline;
}
.tr-price-label { font-weight: 700; color: var(--accent-deep); font-size: 13px; letter-spacing: 0.06em; }
.tr-price-text { font-size: 16px; color: var(--ink); }
@media (max-width: 700px) { .tr-price-row { grid-template-columns: 1fr; gap: 4px; } }

.tr-section { margin-top: 32px; }
.tr-section-head {
  display: flex; align-items: center; gap: 14px; margin-bottom: 4px;
}
.tr-step {
  width: 32px; height: 32px; border-radius: 50%; background: var(--ink); color: var(--bg);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 15px; flex-shrink: 0;
}
.tr-section h2 { margin: 0; font-size: 22px; font-weight: 700; }
.tr-muted-small { font-size: 14px; color: var(--ink-3); font-weight: 400; }
.tr-section-help { margin-left: 46px; color: var(--ink-2); font-size: 14px; margin-bottom: 16px; max-width: 760px; }

.tr-profile {
  background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 20px 22px;
}
.tr-profile-row { display: flex; gap: 12px; flex-wrap: wrap; }
.tr-profile input {
  flex: 1 1 320px; min-width: 0;
  background: var(--bg); border: 1px solid var(--line); border-radius: 6px;
  padding: 12px 14px; font: inherit; outline: none;
}
.tr-profile input:focus { border-color: var(--accent); }
.tr-profile button {
  background: var(--accent); color: white; border: none;
  padding: 12px 24px; border-radius: 6px; font-weight: 600; cursor: pointer;
}
.tr-profile button:hover { background: var(--accent-deep); }
.tr-profile-saved {
  margin-top: 14px; padding: 10px 14px; background: var(--accent-soft);
  border-radius: 6px; font-size: 14px; color: var(--accent-deep);
  display: inline-flex; align-items: center; gap: 8px;
}

.tr-filters {
  background: var(--card); border: 1px solid var(--line); border-radius: 8px;
  padding: 16px 20px; display: flex; gap: 20px; justify-content: space-between;
  flex-wrap: wrap; align-items: center;
}
.tr-chips { display: flex; gap: 6px; flex-wrap: wrap; }
.tr-chip {
  background: transparent; border: 1px solid var(--line); color: var(--ink-2);
  padding: 8px 14px; border-radius: 6px; font: inherit; font-size: 13px;
  font-weight: 500; cursor: pointer; transition: all 0.15s;
}
.tr-chip:hover { border-color: var(--accent); color: var(--ink); }
.tr-chip.active { background: var(--ink); color: var(--bg); border-color: var(--ink); }
.tr-sort-wrap { display: flex; align-items: center; gap: 10px; color: var(--ink-2); font-size: 13px; }
.tr-sort-wrap select {
  background: var(--bg); border: 1px solid var(--line); border-radius: 6px;
  padding: 8px 12px; font: inherit; font-size: 13px;
}

/* EARLY SIGNALS */
.tr-early-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px;
}
.tr-early-card {
  position: relative; background: var(--card);
  border: 2px solid var(--accent); border-radius: 10px; padding: 16px;
  cursor: pointer; transition: all 0.18s; overflow: hidden;
}
.tr-early-card:hover {
  transform: translateY(-2px); box-shadow: 0 10px 30px rgba(45,110,62,0.18);
  background: #f6fcf8;
}
.tr-early-card.selected {
  background: var(--accent); color: white;
  box-shadow: 0 10px 30px rgba(45,110,62,0.3);
}
.tr-early-card.selected .tr-early-pill { background: white; color: var(--accent-deep); }
.tr-early-card.selected .tr-early-ago,
.tr-early-card.selected .ts-label,
.tr-early-card.selected .tr-early-name-ar { color: rgba(255,255,255,0.85); }
.tr-early-card.selected .ts-value { color: white; }
.tr-early-card.selected .tr-early-cta { color: white; }
.tr-early-glow {
  position: absolute; top: -40px; right: -40px; width: 120px; height: 120px;
  background: radial-gradient(circle, rgba(45,110,62,0.2), transparent 70%);
  animation: pulse 2.5s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
}
.tr-early-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; position: relative; z-index: 1; }
.tr-early-pill {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px;
  background: var(--accent); color: white; letter-spacing: 0.08em;
}
.tr-early-ago { font-family: var(--mono); font-size: 10px; color: var(--ink-3); }
.tr-early-card h4 { margin: 4px 0 12px; font-size: 16px; font-weight: 700; line-height: 1.25; position: relative; z-index: 1; }
.tr-early-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  padding: 10px 0; border-top: 1px solid var(--line-soft); border-bottom: 1px solid var(--line-soft);
  position: relative; z-index: 1;
}
.tr-early-stat .ts-label { font-size: 10px; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.04em; }
.tr-early-stat .ts-value { font-family: var(--mono); font-size: 14px; font-weight: 700; color: var(--ink); margin-top: 2px; }
.tr-early-stat .ts-value.up { color: var(--accent-deep); }
.tr-early-cta {
  margin-top: 10px; display: inline-flex; align-items: center; gap: 4px;
  font-size: 13px; font-weight: 600; color: var(--accent-deep); position: relative; z-index: 1;
}

/* RECENTLY CAUGHT */
.tr-recent-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px;
}
.tr-recent-card {
  background: var(--accent-soft); border: 1px solid var(--accent);
  border-radius: 8px; padding: 14px 16px; cursor: pointer;
  transition: all 0.15s;
}
.tr-recent-card:hover { background: var(--accent); color: white; transform: translateY(-1px); }
.tr-recent-card:hover .tr-recent-meta,
.tr-recent-card:hover .tr-recent-name-ar { color: rgba(255,255,255,0.9); }
.tr-recent-card:hover .tr-new-badge { background: white; color: var(--accent-deep); }
.tr-recent-card.selected {
  background: var(--accent-deep); color: white; border-color: var(--accent-deep);
  box-shadow: 0 6px 20px rgba(45,110,62,0.3);
}
.tr-recent-card.selected .tr-recent-meta,
.tr-recent-card.selected .tr-recent-name-ar { color: rgba(255,255,255,0.9); }
.tr-recent-card.selected .tr-new-badge { background: white; color: var(--accent-deep); }
.tr-recent-empty {
  grid-column: 1 / -1;
  background: var(--bg-alt); border: 1px dashed var(--line);
  border-radius: 8px; padding: 20px;
  display: flex; gap: 14px; align-items: flex-start;
  color: var(--ink-2);
}
.tr-recent-empty svg { color: var(--accent-deep); flex-shrink: 0; margin-top: 2px; }
.tr-new-badge {
  display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 8px;
  border-radius: 999px; background: var(--accent); color: white;
  letter-spacing: 0.06em; margin-bottom: 6px;
}
.tr-recent-card h4 { margin: 0 0 6px; font-size: 15px; font-weight: 700; }
.tr-recent-meta { font-size: 12px; color: var(--ink-2); }
.tr-recent-cta {
  display: inline-flex; align-items: center; gap: 4px;
  font-size: 12px; font-weight: 600; color: var(--accent-deep);
  margin-top: 8px;
}
.tr-recent-card:hover .tr-recent-cta { color: white; }

/* CARDS */
.tr-cards {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px;
}
.tr-card {
  background: var(--card); border: 1px solid var(--line);
  border-left: 4px solid var(--card-accent, var(--line));
  border-radius: 8px; padding: 22px; cursor: pointer;
  transition: all 0.18s; display: flex; flex-direction: column; gap: 14px;
}
.tr-card:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.07); border-color: var(--accent); }
.tr-card.selected { border-color: var(--accent); background: var(--bg-alt); }
.tr-card.in-compare { border: 2px solid var(--accent); background: var(--accent-soft); }
.tr-card-top { display: flex; justify-content: space-between; align-items: center; }
.tr-card-top-right { display: flex; align-items: center; gap: 8px; }
.tr-new-mini {
  font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 4px;
  background: var(--accent); color: white; letter-spacing: 0.06em;
}
.tr-checkbox {
  width: 22px; height: 22px; border: 2px solid var(--ink-3);
  border-radius: 5px; display: flex; align-items: center; justify-content: center;
}
.tr-checkbox.checked { background: var(--accent); border-color: var(--accent); color: white; }
.tr-status-pill {
  font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px;
  display: inline-flex; align-items: center; gap: 6px;
}
.tr-status-pill.fresh, .tr-status-pill.rising { background: var(--accent-soft); color: var(--accent-deep); }
.tr-status-pill.peak { background: var(--amber-soft); color: var(--amber); }
.tr-status-pill.saturated { background: var(--red-soft); color: var(--red); }
.tr-card-rank { font-family: var(--mono); font-size: 12px; color: var(--ink-3); }
.tr-card h3 { margin: 0; font-size: 19px; font-weight: 700; line-height: 1.25; }
.tr-card-meta {
  font-size: 12px; color: var(--ink-3); letter-spacing: 0.03em;
  text-transform: uppercase; font-weight: 500;
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
}
.tr-card-meta .dot { color: var(--line); }
.tr-season-pill {
  background: var(--amber-soft); color: var(--amber);
  padding: 2px 8px; border-radius: 4px;
  font-size: 11px; font-weight: 600; text-transform: uppercase;
}

.tr-spark {
  background: var(--bg-alt); border-radius: 6px; padding: 8px 10px;
  display: flex; align-items: center; gap: 10px;
}
.tr-spark-svg { width: 60%; height: 36px; }
.tr-spark-label { font-size: 11px; color: var(--ink-3); }

.tr-card-stats {
  display: flex; flex-direction: column; gap: 6px;
  padding: 12px 0; border-top: 1px solid var(--line-soft);
}
.tr-stat-line { font-size: 13.5px; color: var(--ink-2); display: flex; align-items: center; gap: 10px; }
.tr-stat-line svg { color: var(--ink-3); flex-shrink: 0; }
.tr-stat-line strong { color: var(--ink); font-weight: 600; }
.tr-stat-line.up strong { color: var(--accent-deep); }
.tr-stat-line.down strong { color: var(--red); }

.tr-card-bottom-stats {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
  padding: 12px 0; border-top: 1px solid var(--line-soft);
}
.cbs-label { font-size: 10px; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.04em; }
.cbs-value { font-family: var(--mono); font-size: 13px; font-weight: 600; color: var(--ink); margin-top: 3px; }

.tr-card-score {
  background: var(--bg-alt); border-radius: 6px; padding: 12px 14px;
  display: flex; justify-content: space-between; align-items: center;
}
.tr-card-score-label { font-size: 12px; color: var(--ink-2); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
.tr-card-score-value { font-size: 28px; font-weight: 700; color: var(--accent-deep); font-family: var(--mono); }
.tr-card-score-value .out { font-size: 14px; color: var(--ink-3); font-weight: 400; }
.tr-card-cta {
  display: inline-flex; align-items: center; gap: 6px;
  color: var(--accent-deep); font-weight: 600; font-size: 14px;
}

/* COMPARE FLOATING BAR */
.tr-compare-floating {
  position: sticky; bottom: 12px; z-index: 50;
  margin-top: 16px; background: var(--ink); color: var(--bg);
  padding: 14px 20px; border-radius: 10px;
  display: flex; justify-content: space-between; align-items: center;
  gap: 16px; box-shadow: 0 8px 32px rgba(0,0,0,0.18);
  flex-wrap: wrap;
}
.tr-compare-names { display: block; font-size: 12px; color: rgba(255,255,255,0.7); margin-top: 3px; }
.tr-compare-actions { display: flex; gap: 8px; }
.tr-btn-ghost {
  background: transparent; color: var(--bg); border: 1px solid rgba(255,255,255,0.3);
  padding: 8px 14px; border-radius: 6px; cursor: pointer; font: inherit; font-size: 13px;
}
.tr-btn-ghost:hover { background: rgba(255,255,255,0.1); }
.tr-btn-primary {
  background: var(--accent); color: white; border: none;
  padding: 10px 18px; border-radius: 6px; cursor: pointer; font: inherit; font-weight: 600;
  display: inline-flex; align-items: center; gap: 6px;
}
.tr-btn-primary:hover:not(:disabled) { background: #36864a; }
.tr-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

/* ANALYSIS */
.tr-analysis {
  background: var(--card); border: 2px solid var(--accent);
  border-radius: 10px; padding: 28px; margin-top: 24px;
}
.tr-analysis.tr-compare-result { border-color: var(--ink); }
.tr-analysis-head {
  display: flex; justify-content: space-between; align-items: flex-start;
  gap: 20px; flex-wrap: wrap;
  padding-bottom: 20px; border-bottom: 1px solid var(--line-soft); margin-bottom: 20px;
}
.tr-analysis-eyebrow {
  font-family: var(--mono); font-size: 11px; color: var(--accent-deep);
  letter-spacing: 0.14em; text-transform: uppercase;
  display: inline-flex; align-items: center; gap: 6px; margin-bottom: 8px;
}
.tr-analysis-title { margin: 0; font-size: 26px; font-weight: 700; line-height: 1.2; }
.tr-analysis-sub { color: var(--ink-2); font-size: 14px; margin-top: 6px; }
.tr-quick {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; min-width: 240px;
}
@media (min-width: 700px) { .tr-quick { grid-template-columns: repeat(4, 1fr); min-width: 380px; } }
.tr-quick-cell { background: var(--bg); border-radius: 6px; padding: 10px 12px; }
.tr-quick-label { font-size: 11px; color: var(--ink-3); text-transform: uppercase; letter-spacing: 0.04em; font-weight: 600; }
.tr-quick-value { font-size: 18px; font-weight: 700; margin-top: 3px; font-family: var(--mono); }
.tr-quick-value.fresh, .tr-quick-value.rising { color: var(--accent-deep); }
.tr-quick-value.peak { color: var(--amber); }
.tr-quick-value.saturated, .tr-quick-value.down { color: var(--red); }

.tr-loading {
  display: flex; align-items: center; gap: 12px; font-size: 14px;
  color: var(--ink-2); padding: 24px 0;
}
.tr-loading .spin { animation: spin 0.8s linear infinite; color: var(--accent); }
@keyframes spin { to { transform: rotate(360deg); } }
.tr-error { color: var(--red); padding: 16px; background: var(--red-soft); border-radius: 6px; }

.tr-brief { display: flex; flex-direction: column; }
.tr-brief-row {
  display: grid; grid-template-columns: 200px 1fr; gap: 20px;
  padding: 18px 0; border-bottom: 1px solid var(--line-soft);
}
.tr-brief-row:last-child { border-bottom: none; }
@media (max-width: 700px) { .tr-brief-row { grid-template-columns: 1fr; gap: 6px; } }
.tr-brief-label {
  font-size: 13px; font-weight: 700; color: var(--accent-deep);
  text-transform: uppercase; letter-spacing: 0.08em;
  display: flex; align-items: center; gap: 8px;
}
.tr-brief-text { font-size: 16px; line-height: 1.55; color: var(--ink); }

.tr-followup {
  margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--line-soft);
}
.tr-btn-secondary {
  background: var(--ink); color: var(--bg); border: none;
  padding: 11px 18px; border-radius: 6px; cursor: pointer; font: inherit;
  font-weight: 600; display: inline-flex; align-items: center; gap: 8px;
}
.tr-btn-secondary:hover:not(:disabled) { background: var(--accent-deep); }
.tr-btn-secondary:disabled { opacity: 0.5; cursor: not-allowed; }

.tr-email-result {
  margin-top: 20px; background: var(--bg-alt); border-radius: 8px; padding: 20px;
}
.tr-email-result h4 {
  margin: 0 0 14px; font-size: 16px; font-weight: 700;
  display: flex; align-items: center; gap: 8px;
}
.tr-email-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
}
@media (max-width: 800px) { .tr-email-grid { grid-template-columns: 1fr; } }
.tr-email-block { background: var(--card); border: 1px solid var(--line); border-radius: 6px; padding: 14px; }
.tr-email-flag { font-size: 11px; font-weight: 700; color: var(--accent-deep); margin-bottom: 8px; letter-spacing: 0.08em; }
.tr-email-block pre {
  margin: 0; font-family: var(--sans); font-size: 14px;
  white-space: pre-wrap; line-height: 1.5; color: var(--ink);
}

/* WEEKLY PLAN */
.tr-weekly-day {
  display: grid; grid-template-columns: 140px 1fr; gap: 16px;
  padding: 14px 16px; background: var(--bg); border-radius: 6px;
  border-left: 3px solid var(--accent);
}
@media (max-width: 700px) { .tr-weekly-day { grid-template-columns: 1fr; gap: 4px; } }
.td-day { font-weight: 700; font-size: 13px; color: var(--accent-deep); letter-spacing: 0.06em; }
.td-date { font-size: 11px; color: var(--ink-3); margin-top: 2px; font-family: var(--mono); }
.tr-weekly-action { font-size: 15px; line-height: 1.5; color: var(--ink); }

/* HISTORY (geçmiş trend analizi) */
.tr-history { border-color: #8b6914 !important; }
.tr-history-content { display: flex; flex-direction: column; gap: 4px; }
.tr-hist-h {
  font-size: 17px; font-weight: 700; color: var(--accent-deep);
  margin: 18px 0 8px; padding-top: 14px;
  border-top: 1px solid var(--line-soft);
}
.tr-hist-h:first-child { border-top: none; margin-top: 0; padding-top: 0; }
.tr-hist-h-section {
  color: #8b6914; background: #fffae6; padding: 14px 16px;
  border-radius: 6px; border-top: none; border-left: 4px solid #d4a017;
  margin-top: 24px;
}
.tr-hist-bullet {
  font-size: 15px; line-height: 1.6; color: var(--ink);
  padding: 4px 0 4px 14px;
}
.tr-hist-p {
  font-size: 15px; line-height: 1.6; color: var(--ink-2);
  margin: 6px 0;
}

/* RADAR */
.tr-radar-wrap {
  background: var(--card); border: 1px solid var(--line); border-radius: 8px;
  padding: 24px; display: grid; grid-template-columns: 1fr 280px; gap: 28px;
}
@media (max-width: 900px) { .tr-radar-wrap { grid-template-columns: 1fr; } }
.tr-radar-svg-wrap { width: 100%; max-width: 520px; aspect-ratio: 1; margin: 0 auto; }
.tr-radar-svg { width: 100%; height: 100%; display: block; }
.tr-radar-help h4 { margin: 0 0 10px; font-size: 16px; font-weight: 700; }
.tr-radar-help p { margin: 0 0 10px; font-size: 14px; color: var(--ink-2); }
.tr-radar-legend { display: flex; flex-direction: column; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line-soft); }
.tr-radar-legend-item { font-size: 13px; color: var(--ink-2); display: flex; align-items: center; gap: 10px; }
.tr-radar-legend-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
.tr-radar-tick { font-family: var(--mono); font-size: 10px; fill: var(--ink-3); }
.tr-radar-axis-title { font-family: var(--sans); font-size: 12px; fill: var(--ink); font-weight: 700; }
.tr-radar-dot-label { font-family: var(--sans); font-size: 11px; fill: var(--ink); font-weight: 600; }

.tr-footer {
  margin-top: 40px; padding: 18px 8px; font-size: 12px; color: var(--ink-3);
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  border-top: 1px solid var(--line);
}
`; }
