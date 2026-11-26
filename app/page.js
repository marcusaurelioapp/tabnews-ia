const nomes = ["Filipe", "Renata", "Oliver", "Lily", "Miki"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
