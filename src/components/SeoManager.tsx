import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getArticleBySlug } from "@/data/articles";

type SeoConfig = {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
};

const SITE_NAME = "Exploit.By";
const SITE_URL = "https://exploit.by";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.svg`;
const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const ensureMeta = (selector: string, attribute: "name" | "property", value: string) => {
  let meta = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, value);
    document.head.appendChild(meta);
  }
  return meta;
};

const ensureLink = (selector: string, rel: string) => {
  let link = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.rel = rel;
    document.head.appendChild(link);
  }
  return link;
};

const routeSeo = (pathname: string): SeoConfig => {
  const staticRoutes: Record<string, SeoConfig> = {
    "/": {
      title: "Кибербезопасность, пентест и аудит безопасности для бизнеса",
      description: "Exploit.By оказывает услуги пентеста, Red Team, аудита безопасности, социальной инженерии и оценки соответствия стандартам для компаний в Беларуси и за её пределами.",
      canonicalPath: "/",
    },
    "/services": {
      title: "Услуги кибербезопасности: пентест, аудит, Red Team",
      description: "Полный спектр услуг кибербезопасности: пентест веб-приложений, API, мобильных приложений, сетевой инфраструктуры, Red Team, аудит и scanning уязвимостей.",
      canonicalPath: "/services",
    },
    "/pentest": {
      title: "Пентест: тестирование на проникновение для веба, API, mobile и network",
      description: "Профессиональный пентест веб-приложений, API, мобильных клиентов, внешней и внутренней сети. Выявляем реальные риски раньше злоумышленников.",
      canonicalPath: "/pentest",
    },
    "/pentest/questionnaire": {
      title: "Опросник на пентест — онлайн форма оценки scope проекта",
      description: "Заполните интерактивный опросник на пентест на русском языке. Только корпоративные данные, релевантный scope и быстрая передача анкеты команде Exploit.By.",
      canonicalPath: "/pentest/questionnaire",
    },
    "/red-team": {
      title: "Red Team и симуляция целевых атак",
      description: "Проверяем устойчивость организации к целевым атакам, оцениваем мониторинг, процессы реагирования и практическую готовность команд безопасности.",
      canonicalPath: "/red-team",
    },
    "/audit": {
      title: "Аудит информационной безопасности и соответствие стандартам",
      description: "Аудит инфраструктуры, подготовка к ISO 27001, оценка зрелости процессов ИБ и рекомендации по снижению практических рисков.",
      canonicalPath: "/audit",
    },
    "/vulnerability-scan": {
      title: "Сканирование уязвимостей и регулярный security monitoring",
      description: "Регулярное сканирование уязвимостей для инфраструктуры и приложений с понятными приоритетами и контролем качества remediation.",
      canonicalPath: "/vulnerability-scan",
    },
    "/social-engineering": {
      title: "Социальная инженерия, phishing и awareness assessment",
      description: "Проверка устойчивости сотрудников и процессов к phishing, spear phishing, whaling и vishing с акцентом на реальные организационные риски.",
      canonicalPath: "/social-engineering",
    },
    "/about": {
      title: "О компании Exploit.By — экспертиза в кибербезопасности",
      description: "Exploit.By — бренд ООО Сайберити. Команда специалистов по кибербезопасности с проектами в Беларуси, США и на Ближнем Востоке.",
      canonicalPath: "/about",
    },
    "/partnership": {
      title: "Партнерство и white-label кибербезопасность для компаний",
      description: "Партнерские модели Exploit.By: white-label delivery, offensive security outsourcing, presales support и выполнение проектов по пентесту, scanning, OSINT, форензике и социальной инженерии.",
      canonicalPath: "/partnership",
    },
    "/portfolio": {
      title: "Портфолио проектов по кибербезопасности и пентесту",
      description: "Примеры проектов по пентесту, аудиту безопасности и Red Team для банков, телеком-компаний, госсектора и IT-бизнеса.",
      canonicalPath: "/portfolio",
    },
    "/contacts": {
      title: "Контакты Exploit.By — связаться с командой кибербезопасности",
      description: "Свяжитесь с командой Exploit.By для обсуждения пентеста, аудита, Red Team или оценки зрелости процессов ИБ.",
      canonicalPath: "/contacts",
    },
    "/articles": {
      title: "Статьи по кибербезопасности, пентесту и DevSecOps",
      description: "Практические статьи по пентесту, безопасной разработке, социальной инженерии и зрелым процессам информационной безопасности.",
      canonicalPath: "/articles",
    },
    "/pentest/web": {
      title: "Пентест веб-приложений — оценка реальных рисков веба",
      description: "Проверка веб-приложений на OWASP Top 10, ошибки бизнес-логики, контроль доступа и уязвимости в пользовательских сценариях.",
      canonicalPath: "/pentest/web",
    },
    "/pentest/api": {
      title: "Пентест API — безопасность REST, GraphQL и backend-сервисов",
      description: "Тестирование API на ошибки аутентификации, авторизации, rate limiting, объектный доступ и другие практические риски.",
      canonicalPath: "/pentest/api",
    },
    "/pentest/mobile": {
      title: "Пентест мобильных приложений для iOS и Android",
      description: "Пентест мобильных приложений с DAST, SAST и ручным анализом мобильной логики, хранения данных и интеграций с backend.",
      canonicalPath: "/pentest/mobile",
    },
    "/pentest/network": {
      title: "Пентест сетевой инфраструктуры и внутренних сегментов",
      description: "Оценка безопасности внешнего и внутреннего периметра, Active Directory, сетевой сегментации, Wi‑Fi и exposed сервисов.",
      canonicalPath: "/pentest/network",
    },
    "/pentest/cloud": {
      title: "Пентест облачной инфраструктуры",
      description: "Проверка облачной инфраструктуры, IAM, storage, сетевых политик и сценариев эксплуатации в AWS, Azure и других cloud-средах.",
      canonicalPath: "/pentest/cloud",
    },
    "/pentest/iot": {
      title: "Пентест IoT устройств и embedded-систем",
      description: "Оценка безопасности IoT-устройств, embedded firmware, интерфейсов управления и сетевых сценариев взаимодействия.",
      canonicalPath: "/pentest/iot",
    },
  };

  if (pathname.startsWith("/articles/")) {
    const slug = pathname.replace("/articles/", "");
    const article = getArticleBySlug(slug);
    if (article) {
      return {
        title: article.title,
        description: article.excerpt,
        canonicalPath: `/articles/${article.slug}`,
      };
    }
  }

  return staticRoutes[pathname] ?? {
    title: "Кибербезопасность и тестирование на проникновение",
    description: "Exploit.By — услуги кибербезопасности, пентеста, Red Team и аудита безопасности для современного бизнеса.",
    canonicalPath: pathname,
    robots: pathname === "/404" ? "noindex, nofollow" : DEFAULT_ROBOTS,
  };
};

const SeoManager = () => {
  const location = useLocation();

  useEffect(() => {
    const config = routeSeo(location.pathname);
    const fullTitle = `${config.title} | ${SITE_NAME}`;
    const canonicalUrl = `${SITE_URL}${config.canonicalPath === "/" ? "" : config.canonicalPath}`;
    const robots = config.robots ?? DEFAULT_ROBOTS;

    document.title = fullTitle;

    ensureMeta('meta[name="description"]', "name", "description").content = config.description;
    ensureMeta('meta[name="robots"]', "name", "robots").content = robots;
    ensureMeta('meta[name="yandex"]', "name", "yandex").content = "all";
    ensureMeta('meta[property="og:title"]', "property", "og:title").content = fullTitle;
    ensureMeta('meta[property="og:description"]', "property", "og:description").content = config.description;
    ensureMeta('meta[property="og:url"]', "property", "og:url").content = canonicalUrl;
    ensureMeta('meta[property="og:image"]', "property", "og:image").content = DEFAULT_IMAGE;
    ensureMeta('meta[property="og:image:alt"]', "property", "og:image:alt").content = "Exploit.By — кибербезопасность и тестирование на проникновение";
    ensureMeta('meta[property="og:site_name"]', "property", "og:site_name").content = SITE_NAME;
    ensureMeta('meta[name="twitter:title"]', "name", "twitter:title").content = fullTitle;
    ensureMeta('meta[name="twitter:description"]', "name", "twitter:description").content = config.description;
    ensureMeta('meta[name="twitter:image"]', "name", "twitter:image").content = DEFAULT_IMAGE;

    ensureLink('link[rel="canonical"]', "canonical").href = canonicalUrl;
  }, [location.pathname]);

  return null;
};

export default SeoManager;
