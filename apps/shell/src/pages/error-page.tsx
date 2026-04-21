import { Link } from "react-router-dom";

export function ErrorPage() {
  return (
    <section>
      <h1>Pagina nao encontrada</h1>
      <p>A rota solicitada nao existe no shell.</p>
      <Link to="/home">Voltar para home</Link>
    </section>
  );
}
