import presentationVideo from "@/assets/media/presentacion.mp4.asset.json";
import presentationPoster from "@/assets/media/presentacion.jpg.asset.json";
import nilkeeVideo from "@/assets/media/nilkee.mp4.asset.json";
import nilkeePoster from "@/assets/media/nilkee.jpg.asset.json";
import waycarVideo from "@/assets/media/waycar.mp4.asset.json";
import waycarPoster from "@/assets/media/waycar.jpg.asset.json";
import vectisVideo from "@/assets/media/vectis.mp4.asset.json";
import vectisPoster from "@/assets/media/vectis.jpg.asset.json";
import losAlamosVideo from "@/assets/media/losalamos.mp4.asset.json";
import losAlamosPoster from "@/assets/media/losalamos.jpg.asset.json";
import segurosVideo from "@/assets/media/seguros.mp4.asset.json";
import segurosPoster from "@/assets/media/seguros.jpg.asset.json";
import arenaVideo from "@/assets/media/arenaclubes.mp4.asset.json";
import arenaPoster from "@/assets/media/arenaclubes.jpg.asset.json";
import interioVideo from "@/assets/media/interio.mp4.asset.json";
import interioPoster from "@/assets/media/interio.jpg.asset.json";
import conergiaVideo from "@/assets/media/conergia.mp4.asset.json";
import conergiaPoster from "@/assets/media/conergia.jpg.asset.json";

export type PortfolioVideo = {
  id: string;
  title: string;
  brand: string;
  description: string;
  video: string;
  poster: string;
};

export const featuredVideos: PortfolioVideo[] = [
  {
    id: "presentacion",
    title: "Hola, soy Jacinta",
    brand: "Presentación",
    description: "Así trabajo, contado por mí.",
    video: presentationVideo.url,
    poster: presentationPoster.url,
  },
  {
    id: "nilkee",
    title: "Nilkee",
    brand: "Video UGC",
    description: "Guion, cámara y edición para una plataforma de emprendedores.",
    video: nilkeeVideo.url,
    poster: nilkeePoster.url,
  },
];

export const editedVideos: PortfolioVideo[] = [
  {
    id: "waycar",
    title: "Waycar es pet friendly",
    brand: "Waycar",
    description: "Edición de contenido de marca.",
    video: waycarVideo.url,
    poster: waycarPoster.url,
  },
  {
    id: "vectis",
    title: "Testimonio de un miembro de la comunidad",
    brand: "Vectis",
    description: "Edición de testimonio.",
    video: vectisVideo.url,
    poster: vectisPoster.url,
  },
  {
    id: "los-alamos",
    title: "Inscripciones abiertas: nivel inicial",
    brand: "Colegio Los Álamos",
    description: "Edición de pieza institucional.",
    video: losAlamosVideo.url,
    poster: losAlamosPoster.url,
  },
  {
    id: "seguros-en-promo",
    title: "Cotizá tu seguro de viaje, paso a paso",
    brand: "Seguros en Promo",
    description: "Edición de tutorial para redes.",
    video: segurosVideo.url,
    poster: segurosPoster.url,
  },
  {
    id: "arena",
    title: "Arena es una plataforma para clubes",
    brand: "Arena",
    description: "Edición de video de marca.",
    video: arenaVideo.url,
    poster: arenaPoster.url,
  },
  {
    id: "interio",
    title: "¿Screen o blackout? Por qué elegimos este",
    brand: "Interio Cortinas",
    description: "Edición de contenido de producto.",
    video: interioVideo.url,
    poster: interioPoster.url,
  },
  {
    id: "conergia",
    title: "Reel de marca en motion graphics",
    brand: "Conergia",
    description: "Edición y motion graphics.",
    video: conergiaVideo.url,
    poster: conergiaPoster.url,
  },
];

export const whatsappUrl =
  "https://wa.me/5491138325687?text=Hola%20Jacinta!%20Quiero%20mi%20primer%20video%20para%20mi%20marca.";
