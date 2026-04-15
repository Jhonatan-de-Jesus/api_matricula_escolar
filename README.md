🎓 Sistema de Matrículas com Supabase

Este projeto é um protótipo de sistema de gestão escolar que integra JavaScript puro (Fetch API) com um banco de dados real utilizando Supabase.
O objetivo é realizar operações CRUD (Create, Read, Update, Delete) diretamente pelo navegador.


🚀 Tecnologias Utilizadas

- JavaScript (ES6+)
- Fetch API
- Supabase (PostgreSQL + REST API)
- HTML (para execução no navegador)


⚙️ Guia de Configuração

🗄️ 1. Criar a tabela no Supabase

No SQL Editor, execute:

CREATE TABLE alunos (
    id SERIAL PRIMARY KEY,
    nome_aluno VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


🔐 2. Habilitar acesso (RLS)

ALTER TABLE alunos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Acesso total"
ON alunos
FOR ALL
USING (true)
WITH CHECK (true);


🔑 3. Configurar variáveis no JavaScript

const SUPABASE_URL = 'SUA_URL_AQUI';
const SUPABASE_KEY = 'SUA_CHAVE_AQUI';

⚠️ Nunca publique sua chave real no GitHub!


📌 Funcionalidades (CRUD)

📥 Listar alunos

await gerarAlunos();


➕ Cadastrar aluno

await criarAluno("João Silva", "joao@email.com");


✏️ Atualizar aluno

await atualizarAluno(1, "João Silva Atualizado", "novo@email.com");


❌ Deletar aluno

await deletarAluno(1);


▶️ Como Executar

1. Abra o projeto no Visual Studio Code
2. Execute com Live Server ou abra o arquivo ".html" no navegador
3. Abra o console (F12)
4. Execute as funções e visualize os resultados


🧪 Fluxo de Teste (Desafio)

- ✔️ Cadastrar "Arthur"
- ✔️ Cadastrar "Marcelo"
- ✔️ Listar alunos
- ✔️ Atualizar "Arthur" para "Arthur Silva"
- ✔️ Deletar "Marcelo"
- ✔️ Conferir dados no Supabase


🧠 Aprendizados

Durante o desenvolvimento, o maior desafio foi trabalhar com async/await e entender o comportamento assíncrono das requisições HTTP.
Também foi necessário compreender como o Supabase lida com segurança (RLS) e evitar erros comuns como duplicação de dados (campo UNIQUE).


💡 Melhorias Futuras

- Interface gráfica com HTML e CSS
- Sistema de busca por nome
- Validação de formulários
- Dashboard com exibição de dados
