import styles from "./PodporaLK.module.css";

type Vlastnosti = {
  text?: string;
  siroky?: boolean;
};

export default function PodporaLK({ text = "Podpořeno z rozpočtu Libereckého kraje", siroky = false }: Vlastnosti) {
  return (
    <div className={`${styles.podpora} ${siroky ? styles.siroky : ""}`}>
      <img src="/obrazky/logo-lk-male.webp" alt="Logo Libereckého kraje" width={92} height={40} loading="lazy" />
      <span>{text}</span>
    </div>
  );
}
