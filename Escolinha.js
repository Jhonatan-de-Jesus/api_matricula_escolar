const SUPABASE_URL = 'SEU_SUPABASE_URL';
const SUPABASE_KEY = 'SUA_SUPABASE_KEY';

const URL = `${SUPABASE_URL}/rest/v1/alunos`;

const HEADERS = {
    'apikey': SUPABASE_KEY, 
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation'
};

// POST - Gerar/listar alunos pelo SUS

async function gerarAlunos() {
  try {
    const res = await fetch(`${URL}?select=*`, {
      method: 'GET',
      headers: HEADERS
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Erro real:", data);
      return;
    }

    console.log("Lista de Alunos:");
    console.table(data);

  } catch (err) {
    console.error("Erro ao listar alunos:", err.message);
  }
}
//verificar email existente
async function emailExiste(email) {
  const res = await fetch(`${URL}?email=eq.${email}`, {
    method: 'GET',
    headers: HEADERS
  });

  const data = await res.json();
  return data.length > 0;
}

//criando

async function criarAluno(nome_aluno, email) {
  try {
    if (await emailExiste(email)) {
      console.log(`Email já cadastrado: ${email}`);
      return;
    }

    const res = await fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ nome_aluno, email })
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("ERRO REAL:", data);
      return;
    }

    console.log(`${nome_aluno} cadastrado!`);

  } catch (err) {
    console.error("Erro ao criar aluno:", err.message);
  }
}

//Atualizar aluno

async function atualizarAluno(id, novoNome, novoEmail) {
  try {
    const res = await fetch(`${URL}?id=eq.${id}`, {
      method: 'PATCH',
      headers: HEADERS,
      body: JSON.stringify({
        nome_aluno: novoNome,
        email: novoEmail
      })
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("ERRO REAL:", data);
      return;
    }

    console.log(`Aluno ID ${id} atualizado!`);

  } catch (err) {
    console.error("Erro ao atualizar:", err.message);
  }
}

//Deletar aluno
async function deletarAluno(id) {
  try {
    const res = await fetch(`${URL}?id=eq.${id}`, {
      method: 'DELETE',
      headers: HEADERS
    });

    if (!res.ok) {
      const data = await res.json();
      console.error("ERRO REAL:", data);
      return;
    }

    console.log(`Aluno ID ${id} deletado!`);

  } catch (err) {
    console.error("Erro ao deletar:", err.message);
  }
}

async function executar() {
  await gerarAlunos();

  await criarAluno("João Silva", `joao${Date.now()}@email.com`);
  await criarAluno("Jonatan Caldeira", `jonatan${Date.now()}@email.com`);
  await criarAluno("Maria Oliveira", `maria${Date.now()}@email.com`);
  await criarAluno("Ana Souza", `ana${Date.now()}@email.com`);

  const alunos = await fetch(`${URL}?select=*`, {
    method: 'GET',
    headers: HEADERS
  }).then(res => res.json());

  // pega o primeiro aluno
  const aluno = alunos[0];

  if (aluno) {
    await atualizarAluno(
      aluno.id,
      "Nome Atualizado",
      `novo${Date.now()}@email.com`
    );
    await deletarAluno(aluno.id);
  }
  await gerarAlunos();
}
