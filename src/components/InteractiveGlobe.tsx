/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Building2, FileCheck, Flag, Globe, MapPin, Radar, ShieldCheck } from "lucide-react";

// ── Country IDs that are highlighted (ISO 3166-1 numeric) ─────────────────────
const HIGHLIGHTED_IDS = new Set([840, 634, 112]); // USA, Qatar, Belarus

// ── Russian country name lookup for tooltip ────────────────────────────────────
const COUNTRY_NAMES: Record<number, string> = {
  4:"Афганистан",8:"Албания",12:"Алжир",24:"Ангола",32:"Аргентина",
  36:"Австралия",40:"Австрия",50:"Бангладеш",56:"Бельгия",68:"Боливия",
  76:"Бразилия",100:"Болгария",104:"Мьянма",112:"Беларусь",116:"Камбоджа",
  120:"Камерун",124:"Канада",144:"Шри-Ланка",152:"Чили",156:"Китай",
  170:"Колумбия",180:"ДР Конго",191:"Хорватия",192:"Куба",203:"Чехия",
  208:"Дания",218:"Эквадор",818:"Египет",231:"Эфиопия",246:"Финляндия",
  250:"Франция",276:"Германия",288:"Гана",300:"Греция",332:"Гаити",
  348:"Венгрия",356:"Индия",360:"Индонезия",364:"Иран",368:"Ирак",
  372:"Ирландия",376:"Израиль",380:"Италия",392:"Япония",400:"Иордания",
  398:"Казахстан",404:"Кения",408:"КНДР",410:"Республика Корея",
  414:"Кувейт",418:"Лаос",422:"Ливан",434:"Ливия",458:"Малайзия",
  466:"Мали",484:"Мексика",504:"Марокко",508:"Мозамбик",516:"Намибия",
  524:"Непал",528:"Нидерланды",554:"Новая Зеландия",558:"Никарагуа",
  566:"Нигерия",578:"Норвегия",586:"Пакистан",591:"Панама",
  598:"Папуа — Новая Гвинея",604:"Перу",608:"Филиппины",616:"Польша",
  620:"Португалия",634:"Катар",642:"Румыния",643:"Россия",646:"Руанда",
  682:"Саудовская Аравия",686:"Сенегал",706:"Сомали",710:"ЮАР",
  724:"Испания",729:"Судан",752:"Швеция",756:"Швейцария",760:"Сирия",
  762:"Таджикистан",764:"Таиланд",792:"Турция",800:"Уганда",804:"Украина",
  784:"ОАЭ",826:"Великобритания",840:"США",858:"Уругвай",
  860:"Узбекистан",862:"Венесуэла",704:"Вьетнам",887:"Йемен",894:"Замбия",716:"Зимбабве",
};

// ── Project detail data ────────────────────────────────────────────────────────
type LocationDetail = {
  country: string;
  region: string;
  project: string;
  summary: string;
  formats: string[];
  icon: React.ReactNode;
};

const LOCATIONS: Array<{ id: number } & LocationDetail> = [
  {
    id: 112,
    country: "Беларусь",
    region: "Восточная Европа",
    project: "Комплексные проекты для банковского и корпоративного сектора",
    summary: "Пентест веб-приложений, внутренней инфраструктуры, Active Directory и сценарии социальной инженерии с учётом ограничений промышленной среды.",
    formats: ["Веб", "Внутренняя сеть", "Социальная инженерия"],
    icon: <Building2 className="h-4 w-4" />,
  },
  {
    id: 840,
    country: "США",
    region: "Северная Америка",
    project: "Подготовка к ISO 27001 и оценка зрелости процессов ИБ",
    summary: "Работа с документацией, контрольными мерами и техническими рисками перед аудитом и трансформацией внутренних процессов безопасности.",
    formats: ["Подготовка к аудиту", "Контрольные меры", "Зрелость процессов"],
    icon: <FileCheck className="h-4 w-4" />,
  },
  {
    id: 634,
    country: "Катар",
    region: "Ближний Восток",
    project: "Пентест мобильных приложений и API для чувствительных сервисов",
    summary: "Проверка мобильных клиентов, backend-логики, сценариев аутентификации и устойчивости интеграций для чувствительных цифровых сервисов.",
    formats: ["Мобильные приложения", "API", "Сценарии аутентификации"],
    icon: <Flag className="h-4 w-4" />,
  },
];

const PULSE_DELAYS: Record<number, string> = { 112: "0s", 840: "0.8s", 634: "1.6s" };

// Zoom scale used when flying to each country
const FLY_SCALES: Record<number, number> = { 840: 2.8, 112: 4, 634: 5 };

const regionHighlights = [
  {
    Icon: Radar,
    title: "Фокус на реальном риске",
    text: "Выстраиваем проверку вокруг ролей, маршрутов данных и сценариев эксплуатации, которые действительно важны для бизнеса заказчика.",
  },
  {
    Icon: ShieldCheck,
    title: "Адаптация под среду",
    text: "Учитываем требования регуляторов, ограничения промышленной среды, внутренние процессы клиента и формат взаимодействия с командами.",
  },
];

// ── CDN script loader ─────────────────────────────────────────────────────────
const loadScript = (src: string, globalKey: string): Promise<void> =>
  new Promise((resolve) => {
    if ((window as any)[globalKey]) { resolve(); return; }
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) { existing.addEventListener("load", () => resolve()); return; }
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    document.head.appendChild(s);
  });

// ── Component ─────────────────────────────────────────────────────────────────
const InteractiveGlobe = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const flyToRef = useRef<((id: number) => void) | null>(null);
  const updateHighlightRef = useRef<((id: number) => void) | null>(null);
  const [activeId, setActiveId] = useState<number>(112);
  const [mapReady, setMapReady] = useState(false);
  const [tooltip, setTooltip] = useState({ name: "", x: 0, y: 0, visible: false, hl: false });

  // Stable refs so D3 closures always have the latest setters
  const setActiveIdRef = useRef(setActiveId);
  const setTooltipRef = useRef(setTooltip);

  useEffect(() => {
    if (!mapRef.current) return;
    let destroyed = false;
    const container = mapRef.current;

    const init = async () => {
      await loadScript("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js", "d3");
      await loadScript("https://cdn.jsdelivr.net/npm/topojson-client@3/dist/topojson-client.min.js", "topojson");
      if (destroyed || !mapRef.current) return;

      const d3 = (window as any).d3;
      const topo = (window as any).topojson;

      const W = container.clientWidth || 800;
      const H = Math.round(W * 9 / 16);

      const svg = d3.select(container)
        .append("svg")
        .attr("width", "100%")
        .attr("height", "100%")
        .style("display", "block");

      // ── Defs ──────────────────────────────────────────────────────
      const defs = svg.append("defs");

      const og = defs.append("radialGradient").attr("id", "ig-ocean")
        .attr("cx", "50%").attr("cy", "50%").attr("r", "72%");
      og.append("stop").attr("offset", "0%").attr("stop-color", "#0a1929");
      og.append("stop").attr("offset", "100%").attr("stop-color", "#040c18");

      const glowF = defs.append("filter").attr("id", "ig-glow")
        .attr("x", "-80%").attr("y", "-80%").attr("width", "260%").attr("height", "260%");
      glowF.append("feGaussianBlur").attr("stdDeviation", "4").attr("result", "blur");
      const fm = glowF.append("feMerge");
      fm.append("feMergeNode").attr("in", "blur");
      fm.append("feMergeNode").attr("in", "SourceGraphic");

      // ── Layers ────────────────────────────────────────────────────
      const g = svg.append("g");

      const proj = d3.geoNaturalEarth1().scale(W / 6.28).translate([W / 2, H / 2]);
      const geoPath = d3.geoPath().projection(proj);

      // Zoom / pan
      const zoomBehavior = d3.zoom()
        .scaleExtent([0.7, 14])
        .on("zoom", (e: any) => g.attr("transform", e.transform));
      svg.call(zoomBehavior);

      // Ocean
      g.append("path").datum({ type: "Sphere" })
        .attr("fill", "url(#ig-ocean)").attr("d", geoPath);

      // Graticule
      g.append("path")
        .datum(d3.geoGraticule().step([30, 30])())
        .attr("fill", "none").attr("stroke", "#0b1d30").attr("stroke-width", 0.4)
        .attr("d", geoPath);

      // ── Load world topology ───────────────────────────────────────
      const world = await d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
      if (destroyed) return;

      const countries = topo.feature(world, world.objects.countries);
      const borders = topo.mesh(world, world.objects.countries, (a: any, b: any) => a !== b);

      // Country fills
      const countryPaths = g.selectAll("path.ig-c")
        .data(countries.features)
        .join("path")
        .attr("class", "ig-c")
        .attr("fill", (d: any) => HIGHLIGHTED_IDS.has(+d.id) ? "#1a4a9e" : "#0d2040")
        .attr("stroke", (d: any) => HIGHLIGHTED_IDS.has(+d.id) ? "#2d5fbe" : "#16304f")
        .attr("stroke-width", (d: any) => HIGHLIGHTED_IDS.has(+d.id) ? 0.7 : 0.3)
        .attr("d", geoPath)
        .style("cursor", (d: any) => HIGHLIGHTED_IDS.has(+d.id) ? "pointer" : "default")
        .on("mousemove", function (ev: any, d: any) {
          const id = +d.id;
          const name = COUNTRY_NAMES[id];
          if (!name) return;
          const rect = container.getBoundingClientRect();
          setTooltipRef.current({
            name, hl: HIGHLIGHTED_IDS.has(id), visible: true,
            x: ev.clientX - rect.left,
            y: ev.clientY - rect.top - 56,
          });
        })
        .on("mouseleave", () => setTooltipRef.current((t) => ({ ...t, visible: false })))
        .on("click", (_ev: any, d: any) => {
          const id = +d.id;
          if (HIGHLIGHTED_IDS.has(id)) setActiveIdRef.current(id);
        });

      // Border mesh
      g.append("path").datum(borders)
        .attr("fill", "none").attr("stroke", "rgba(20,45,82,0.55)").attr("stroke-width", 0.3)
        .attr("d", geoPath);

      // ── Centroids for highlighted countries ───────────────────────
      const centroids: Record<number, [number, number]> = {};
      countries.features.forEach((f: any) => {
        const id = +f.id;
        if (HIGHLIGHTED_IDS.has(id)) {
          const c = geoPath.centroid(f);
          if (c && !isNaN(c[0])) centroids[id] = c;
        }
      });

      // ── Pulse rings + dot markers ─────────────────────────────────
      const pulseG = g.append("g");
      HIGHLIGHTED_IDS.forEach((id) => {
        const c = centroids[id];
        if (!c) return;
        const delay = PULSE_DELAYS[id] ?? "0s";

        // Animated pulse ring (SMIL)
        const ring = pulseG.append("circle")
          .attr("cx", c[0]).attr("cy", c[1]).attr("r", 5)
          .attr("fill", "none").attr("stroke", "#60a5fa").attr("stroke-width", 1.5);
        ring.append("animate").attr("attributeName", "r")
          .attr("values", "5;22;22").attr("dur", "2.5s").attr("begin", delay).attr("repeatCount", "indefinite");
        ring.append("animate").attr("attributeName", "opacity")
          .attr("values", "0.85;0;0").attr("dur", "2.5s").attr("begin", delay).attr("repeatCount", "indefinite");

        // Glow dot
        pulseG.append("circle")
          .attr("cx", c[0]).attr("cy", c[1]).attr("r", 5)
          .attr("fill", "#2563eb").attr("stroke", "#93c5fd").attr("stroke-width", 0.8)
          .attr("filter", "url(#ig-glow)")
          .style("cursor", "pointer")
          .on("click", () => setActiveIdRef.current(id))
          .on("mousemove", (ev: any) => {
            const rect = container.getBoundingClientRect();
            setTooltipRef.current({
              name: COUNTRY_NAMES[id] ?? "",
              hl: true, visible: true,
              x: ev.clientX - rect.left,
              y: ev.clientY - rect.top - 56,
            });
          })
          .on("mouseleave", () => setTooltipRef.current((t) => ({ ...t, visible: false })));

        // White centre
        pulseG.append("circle")
          .attr("cx", c[0]).attr("cy", c[1]).attr("r", 2)
          .attr("fill", "#fff").attr("pointer-events", "none");
      });

      // ── Imperative helpers exposed via refs ───────────────────────
      updateHighlightRef.current = (id: number) => {
        countryPaths
          .attr("fill", (d: any) => {
            const cid = +d.id;
            if (cid === id) return "#2563eb";
            if (HIGHLIGHTED_IDS.has(cid)) return "#1a4a9e";
            return "#0d2040";
          })
          .attr("filter", (d: any) => +d.id === id ? "url(#ig-glow)" : null);
      };

      flyToRef.current = (id: number) => {
        const c = centroids[id];
        if (!c) return;
        const s = FLY_SCALES[id] ?? 4;
        const t = d3.zoomIdentity.translate(W / 2, H / 2).scale(s).translate(-c[0], -c[1]);
        svg.transition().duration(900).ease(d3.easeCubicInOut).call(zoomBehavior.transform, t);
      };

      // Initial state — fit all 3 highlighted countries without showing the full-world oval
      updateHighlightRef.current(112);
      if (!destroyed) setMapReady(true);

      const pts = Object.values(centroids) as [number, number][];
      if (pts.length >= 1) {
        const xs = pts.map((p) => p[0]);
        const ys = pts.map((p) => p[1]);
        const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
        const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
        const spanX = Math.max(...xs) - Math.min(...xs);
        const spanY = Math.max(...ys) - Math.min(...ys);
        // Fit to the bounding box with padding, but clamp so we never show the oval
        const fitScale = Math.min(W / (spanX * 2.4), H / (spanY * 2.4));
        const scale = Math.min(Math.max(fitScale, 1.2), 2.5);
        const t = d3.zoomIdentity.translate(W / 2, H / 2).scale(scale).translate(-cx, -cy);
        setTimeout(() => svg.transition().duration(700).ease(d3.easeCubicInOut).call(zoomBehavior.transform, t), 300);
      }
    };

    init();
    return () => {
      destroyed = true;
      container.querySelector("svg")?.remove();
    };
  }, []);

  // Sync map highlight whenever activeId changes via sidebar
  useEffect(() => {
    updateHighlightRef.current?.(activeId);
  }, [activeId]);

  const handleLocationClick = (id: number) => {
    setActiveId(id);
    flyToRef.current?.(id);
  };

  const activeLoc = LOCATIONS.find((l) => l.id === activeId) ?? LOCATIONS[0];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-card/90 p-4 shadow-card backdrop-blur-sm sm:rounded-[32px] sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.08),transparent_32%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.10),transparent_36%)]" />

      <div className="relative space-y-6 lg:space-y-8">
        {/* ── Header ────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <Globe className="h-3.5 w-3.5" />
              География проектов
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Международные проекты с локальным пониманием среды
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Работаем с проектами в разных регионах и адаптируем формат проверки под отраслевой контекст, ограничения инфраструктуры и ожидания внутренних команд заказчика.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 xl:min-w-[400px]">
            {[
              { label: "Активные регионы", value: "3" },
              { label: "Форматы", value: "Веб / API / Mobile" },
              { label: "Подход", value: "Ориентация на риск" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-border/50 bg-background/75 p-3 text-center sm:p-4">
                <div className="font-display text-sm font-bold text-foreground sm:text-base">{item.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Map + Sidebar ─────────────────────────────────────────── */}
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_300px]">
          {/* Map column */}
          <div className="space-y-4">
            {/* Map */}
            <div
              className="relative overflow-hidden rounded-[20px] border border-primary/20"
              style={{ aspectRatio: "16/9" }}
            >
              {/* Loading spinner */}
              {!mapReady && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#060e1b]">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
                </div>
              )}
              <div ref={mapRef} className="h-full w-full" />

              {/* Tooltip */}
              {tooltip.visible && (
                <div
                  className="pointer-events-none absolute z-50 -translate-x-1/2"
                  style={{ left: tooltip.x, top: tooltip.y }}
                >
                  <div
                    className={`rounded-lg border px-3 py-2 text-xs shadow-lg backdrop-blur-sm ${
                      tooltip.hl
                        ? "border-primary/50 bg-background/95 text-foreground"
                        : "border-border/60 bg-background/85 text-muted-foreground"
                    }`}
                  >
                    <div className="font-semibold">{tooltip.name}</div>
                    {tooltip.hl && <div className="mt-0.5 text-[10px] text-primary">Подтверждённый проектный опыт</div>}
                  </div>
                  <div className="mx-auto h-2 w-2 rotate-45 border-b border-r border-border/60 bg-background/85" style={{ marginTop: -1 }} />
                </div>
              )}
            </div>

            {/* Feature cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {regionHighlights.map(({ Icon, title, text }) => (
                <div key={title} className="rounded-[24px] border border-border/50 bg-card/70 p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-foreground">{title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">
            {/* Active location detail */}
            <div className="rounded-[20px] border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {activeLoc.icon}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="font-display text-sm font-semibold text-foreground">{activeLoc.country}</p>
                    <span className="rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-primary">{activeLoc.region}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">{activeLoc.project}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{activeLoc.summary}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {activeLoc.formats.map((fmt) => (
                      <span key={fmt} className="rounded-full border border-border/50 bg-background/80 px-2 py-0.5 text-[10px] text-muted-foreground">
                        {fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Location list */}
            {LOCATIONS.map((loc) => {
              const isActive = loc.id === activeId;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleLocationClick(loc.id)}
                  className={`w-full rounded-[18px] border p-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? "border-primary/35 bg-primary/10 shadow-md shadow-primary/10"
                      : "border-border/50 bg-card/70 hover:border-primary/20 hover:bg-background/70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        <MapPin className="h-2.5 w-2.5 text-primary" />
                        {loc.region}
                      </div>
                      <h4 className="mt-1 font-display text-sm font-semibold text-foreground">{loc.country}</h4>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{loc.project}</p>
                    </div>
                    <ArrowUpRight className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveGlobe;
