type Livro = {
    id: string;
    titulo: string;
    disponivel: boolean;
};

let biblioteca: Livro[] = [];

// Adicionar livro
function adicionarLivro(livro: Livro) {
    biblioteca.push(livro);
}

// "Alugar" livro (emprestar)
function emprestarLivro(id: string) {
    const livro = biblioteca.find((l) => l.id === id);

    if (livro && livro.disponivel) {
        livro.disponivel = false;
        console.log("Livro ${livro.titulo} emprestado!");
    } else {
        console.log("Livro não disponível.");
    }
}

// Listar livros disponíveis
function listarDisponiveis() {
    return biblioteca.filter((l) => l.disponivel);
}

// Adicionando livros
adicionarLivro({ id: "001", titulo: "Dom Casmurro", disponivel: true });
adicionarLivro({ id: "002", titulo: "O Pequeno Príncipe", disponivel: true });
adicionarLivro({ id: "003", titulo: "1984", disponivel: false });
adicionarLivro({ id: "004", titulo: "O Senhor dos Anéis", disponivel: true });
adicionarLivro({ id: "005", titulo: "A Revolução dos Bichos", disponivel: true });
adicionarLivro({ id: "006", titulo: "Harry Potter e a Pedra Filosofal", disponivel: true });
adicionarLivro({ id: "007", titulo: "Cem Anos de Solidão", disponivel: false });
adicionarLivro({ id: "008", titulo: "O Hobbit", disponivel: true });
adicionarLivro({ id: "009", titulo: "A Menina que Roubava Livros", disponivel: true });
adicionarLivro({ id: "010", titulo: "O Código Da Vinci", disponivel: false });

console.log("📘 Livros disponíveis:", listarDisponiveis().map(l => l.titulo));

emprestarLivro("002"); // empresta "O Pequeno Príncipe"

console.log("📚 Após o empréstimo:", listarDisponiveis().map(l => l.titulo));