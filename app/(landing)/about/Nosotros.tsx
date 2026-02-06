import React from "react";
import Image from "next/image";
import styles from "./nosotros.module.css";
import clsx from "clsx";

export default function Nosotros() {
  const gallery = [
    {
      src: "/img/veteranos.webp",
      alt: "Exposición",
      width: 300,
      height: 500,
      class: "square1",
    },
    {
      src: "/img/fraces.webp",
      alt: "Exposición",
      width: 500,
      height: 300,
      class: "square2",
    },
    {
      src: "/img/abanderado.webp",
      alt: "Exposición",
      width: 500,
      height: 300,
      class: "square3",
    },
    {
      src: "/img/expo.webp",
      alt: "Exposición",
      width: 300,
      height: 500,
      class: "square4",
    },
  ];

  return (
    <section className={styles.about} id="nosotros">
      <div className={styles.gallery}>
        {gallery.map((it, index) => (
          <div
            key={index}
            className={clsx(styles.square, it.class && styles[it.class])}
          >
            <Image
              src={it.src}
              alt={it.alt}
              width={it.width}
              height={it.height}
            />
          </div>
        ))}
      </div>

      <div className={styles.aboutInfo}>
        <h1 className={styles.title} >Nosotros</h1>

        <h2 className={styles.subtitle}>
          E.E.S N°59 Conocido como{" "}
          <strong>Bachi 72</strong>
        </h2>
        <p className={styles.description}>
          Fundada en 1988, en las intalaciones del{" "}
          <strong> Colegio E.E.P N°990 </strong>funcionando en el turno noche.
          Años después, gracias al apoyo de la comunidad, se trasladó al
          edificio del exmercado municipal, ubicado en el 713 viviendas. Al
          principio fue difícil, pero con el esfuerzo de la comunidad, el
          colegio fue creciendo y se convirtió en lo que es hoy en día
        </p>
      </div>
    </section>
  );
}
