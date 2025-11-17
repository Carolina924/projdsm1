fetch('../json/livros.json')
  .then(response => response.json())
  .then(dados => {
    const tabela = document.querySelector('#tabela-hqs tbody');
    dados.forEach(livro => {
      const linha = document.createElement('tr');
      linha.innerHTML = `
        <td>${livro.titulo}</td>
        <td>${livro.paginas}</td>
        <td>${livro.editora || ''}</td>
      `;
      tabela.appendChild(linha);
    });
  })
  .catch(erro => console.error('Erro ao carregar o JSON:', erro));
