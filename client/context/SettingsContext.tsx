import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "es" | "fr" | "ar" | "zh";
export type Region =
  | "north-america"
  | "europe"
  | "asia"
  | "latin-america"
  | "middle-east";

interface SettingsContextType {
  language: Language;
  region: Region;
  setLanguage: (lang: Language) => void;
  setRegion: (region: Region) => void;
  t: (key: string) => string;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

const translations: Record<Language, Record<string, string>> = {
  en: {
    "app.title": "Discover Amazing Places",
    "app.subtitle":
      "Find the best restaurants, cafés, salons, gyms, and spas near you",
    "auth.login": "Login",
    "auth.register": "Create Account",
    "auth.guest": "Continue as Guest",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Name",
    "nav.home": "Home",
    "nav.search": "Search",
    "nav.map": "Map",
    "nav.favorites": "Favorites",
    "nav.profile": "Profile",
    "place.information": "Information",
    "place.reviews": "Reviews",
    "place.comments": "Comments",
    "place.address": "Address",
    "place.phone": "Phone",
    "place.hours": "Hours",
    "place.rating": "Rating",
    "place.addReview": "Write a Review",
    "place.addComment": "Add Comment",
    "place.deleteComment": "Delete",
    "place.flagComment": "Report",
    "place.logout": "Logout",
    "settings.language": "Language",
    "settings.region": "Region",
    "settings.theme": "Theme",
  },
  es: {
    "app.title": "Descubre lugares increíbles",
    "app.subtitle":
      "Encuentra los mejores restaurantes, cafés, salones, gimnasios y spas cerca de ti",
    "auth.login": "Iniciar sesión",
    "auth.register": "Crear cuenta",
    "auth.guest": "Continuar como invitado",
    "auth.email": "Correo electrónico",
    "auth.password": "Contraseña",
    "auth.name": "Nombre",
    "nav.home": "Inicio",
    "nav.search": "Buscar",
    "nav.map": "Mapa",
    "nav.favorites": "Favoritos",
    "nav.profile": "Perfil",
    "place.information": "Información",
    "place.reviews": "Reseñas",
    "place.comments": "Comentarios",
    "place.address": "Dirección",
    "place.phone": "Teléfono",
    "place.hours": "Horarios",
    "place.rating": "Calificación",
    "place.addReview": "Escribir una reseña",
    "place.addComment": "Agregar comentario",
    "place.deleteComment": "Eliminar",
    "place.flagComment": "Reportar",
    "place.logout": "Cerrar sesión",
    "settings.language": "Idioma",
    "settings.region": "Región",
    "settings.theme": "Tema",
  },
  fr: {
    "app.title": "Découvrez des lieux étonnants",
    "app.subtitle":
      "Trouvez les meilleurs restaurants, cafés, salons, gymnases et spas près de chez vous",
    "auth.login": "Connexion",
    "auth.register": "Créer un compte",
    "auth.guest": "Continuer en tant qu'invité",
    "auth.email": "E-mail",
    "auth.password": "Mot de passe",
    "auth.name": "Nom",
    "nav.home": "Accueil",
    "nav.search": "Recherche",
    "nav.map": "Carte",
    "nav.favorites": "Favoris",
    "nav.profile": "Profil",
    "place.information": "Informations",
    "place.reviews": "Avis",
    "place.comments": "Commentaires",
    "place.address": "Adresse",
    "place.phone": "Téléphone",
    "place.hours": "Horaires",
    "place.rating": "Évaluation",
    "place.addReview": "Écrire un avis",
    "place.addComment": "Ajouter un commentaire",
    "place.deleteComment": "Supprimer",
    "place.flagComment": "Signaler",
    "place.logout": "Déconnexion",
    "settings.language": "Langue",
    "settings.region": "Région",
    "settings.theme": "Thème",
  },
  ar: {
    "app.title": "اكتشف أماكن مذهلة",
    "app.subtitle":
      "ابحث عن أفضل المطاعم والمقاهي والصالونات والصالات الرياضية والمنتجعات الصحية بالقرب منك",
    "auth.login": "تسجيل الدخول",
    "auth.register": "إنشاء حساب",
    "auth.guest": "المتابعة كضيف",
    "auth.email": "البريد الإلكتروني",
    "auth.password": "كلمة المرور",
    "auth.name": "الاسم",
    "nav.home": "الرئيسية",
    "nav.search": "بحث",
    "nav.map": "خريطة",
    "nav.favorites": "المفضلة",
    "nav.profile": "الملف الشخصي",
    "place.information": "معلومات",
    "place.reviews": "التقييمات",
    "place.comments": "التعليقات",
    "place.address": "العنوان",
    "place.phone": "الهاتف",
    "place.hours": "الساعات",
    "place.rating": "التقييم",
    "place.addReview": "كتابة تقييم",
    "place.addComment": "إضافة تعليق",
    "place.deleteComment": "حذف",
    "place.flagComment": "الإبلاغ",
    "place.logout": "تسجيل الخروج",
    "settings.language": "اللغة",
    "settings.region": "المنطقة",
    "settings.theme": "الموضوع",
  },
  zh: {
    "app.title": "发现惊人的地方",
    "app.subtitle": "找到靠近你的最好的餐厅、咖啡馆、沙龙、健身房和水疗中心",
    "auth.login": "登录",
    "auth.register": "创建账户",
    "auth.guest": "以游客身份继续",
    "auth.email": "电子邮件",
    "auth.password": "密码",
    "auth.name": "名称",
    "nav.home": "首页",
    "nav.search": "搜索",
    "nav.map": "地图",
    "nav.favorites": "收藏",
    "nav.profile": "个人资料",
    "place.information": "信息",
    "place.reviews": "评论",
    "place.comments": "评论",
    "place.address": "地址",
    "place.phone": "电话",
    "place.hours": "时间",
    "place.rating": "评分",
    "place.addReview": "写评论",
    "place.addComment": "添加评论",
    "place.deleteComment": "删除",
    "place.flagComment": "举报",
    "place.logout": "登出",
    "settings.language": "语言",
    "settings.region": "地区",
    "settings.theme": "主题",
  },
};

const regionLabels: Record<Region, string> = {
  "north-america": "North America",
  europe: "Europe",
  asia: "Asia",
  "latin-america": "Latin America",
  "middle-east": "Middle East",
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [region, setRegionState] = useState<Region>("north-america");

  useEffect(() => {
    const storedLanguage = localStorage.getItem("language") as Language;
    const storedRegion = localStorage.getItem("region") as Region;

    if (storedLanguage) setLanguageState(storedLanguage);
    if (storedRegion) setRegionState(storedRegion);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const setRegion = (reg: Region) => {
    setRegionState(reg);
    localStorage.setItem("region", reg);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations["en"]?.[key] || key;
  };

  return (
    <SettingsContext.Provider
      value={{
        language,
        region,
        setLanguage,
        setRegion,
        t,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

export { regionLabels };
