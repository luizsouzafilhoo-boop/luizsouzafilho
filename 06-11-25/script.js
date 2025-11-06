async function buscarPosts() {
  const tabela = document.getElementById("postsTable");
  const corpoTabela = tabela.querySelector("tbody");
  const loading = document.getElementById("loading");
  const errorDiv = document.getElementById("error");

  try {
    loading.style.display = "block";
    errorDiv.textContent = "";

    const resposta = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!resposta.ok) {
      throw new Error(`Erro na requisição: ${resposta.status}`);
    }

    const posts = await resposta.json();

    loading.style.display = "none";
    tabela.style.display = "table";

    posts.forEach(post => {
      const linha = document.createElement("tr");
      const titulo = document.createElement("td");
      const corpo = document.createElement("td");

      titulo.textContent = post.title;
      corpo.textContent = post.body;

      linha.appendChild(titulo);
      linha.appendChild(corpo);
      corpoTabela.appendChild(linha);
    });
  } catch (erro) {
    loading.style.display = "none";
    tabela.style.display = "none";
    errorDiv.textContent = "❌ Ocorreu um erro ao carregar os posts: " + erro.message;
  }
}

buscarPosts();
