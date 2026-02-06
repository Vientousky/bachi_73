import Card from "./Card";
import styles from "./index.module.css";

export default function page() {
  const hierarchy = [
    {
      title: "Turno Manaña directorar general:",
      description: "Facundes Maria",
      linea: false,
    },
    {
      title: "Turno Tarde vicedirectora:",
      description: "Marisa Martinez",
      linea: true,
    },
    {
      title: "Turno Vespertino vicedirector:",
      description: "Dante Balda",
      linea: true,
    },
    {
      title: "Turno Vespertino vicedirector:",
      description: "Dante Balda",
      linea: true,
    },
    {
      title: "Scretaria:",
      description: "Ruiz Dias Mariela",
      linea: true,
    },
  ];

  return (
    <main className={styles.wrapping}>
      <h1>Jerarquia institucional EES N59</h1>

      <section className={styles.hierarchy}>
        {hierarchy.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            description={item.description}
            line={item.linea}
            index={index}
          />
        ))}
      </section>
    </main>
  );
}
