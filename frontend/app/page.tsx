import { Curso } from '../types'; // Ajustado o caminho para subir um nível

async function getCursos(): Promise<Curso[]> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cursos/`, {
    cache: 'no-store',
  });

  if (!res.ok) throw new Error('Erro ao buscar cursos');

  return res.json();
}

export default async function Home() {
  // Adicionamos um try/catch simples para não quebrar a tela se o Django estiver desligado
  let cursos: Curso[] = [];
  try {
    cursos = await getCursos();
  } catch (error) {
    console.error("Erro de conexão:", error);
  }

  return (
    <main className="min-h-screen p-8 bg-slate-50 text-slate-900">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8">
          📚 Learning Management System
        </h1>
        
        <div className="space-y-4">
          {cursos.length > 0 ? (
            cursos.map((curso) => (
              <div key={curso.id} className="p-6 bg-white shadow-sm border rounded-lg hover:shadow-md transition">
                <h2 className="text-xl font-bold text-blue-600">{curso.titulo}</h2>
                <p className="text-slate-600 mt-2">{curso.descricao}</p>
                <div className="mt-4 text-xs text-slate-400">
                  Adicionado em: {new Date(curso.data_criacao).toLocaleDateString('pt-BR')}
                </div>
              </div>
            ))
          ) : (
            <div className="p-10 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-700">
              Nenhum curso encontrado. O Django está rodando na porta 8000?
            </div>
          )}
        </div>
      </div>
    </main>
  );
}