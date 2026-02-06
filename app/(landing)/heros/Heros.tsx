import styles from "./home.module.css";
import Link from "next/link";

export default function Heros() {
  return (
    <>
      <div className={styles.warning}>
        <p>
          Web no official del colegio EES N59 / Todo la información tomerserla
          con pinza
        </p>
      </div>

      <section className={styles.hero} id="heros">
        <div className={styles.container}>
          <h1>
            ¡Sea bievenido a la <strong className="text-gradient">ESS N59!</strong>
          </h1>

          <p>
            nuestras intituciones todos son inteligentes solo hay que encontrar en donde.
          </p>

          <div className={styles.link}>
            <Link className={styles.ir} href="/reglamento">
              Ver Reglamento
            </Link>

            <a className={styles.donwload} href="">
              Descargar
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
