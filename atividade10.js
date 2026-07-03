const biblioteca = {
    livros: [
        {titulo: "As aventuras de Arolplayer",
            autor: "Peter, Rodrigo",
            anoPublicacao: 2025},
        
        {titulo: "O mundo Perdido",
            autor: "Peter, Rodrigo",
            anoPublicacao: 2023},
    
        {titulo: "Oque será de Mim?",
            autor: "Peter, Rodrigo",
            anoPublicacao: 2013},
    ]
}
function escreverLivros(biblioteca) {
    for (let livro of biblioteca.livros) {
        if(livro.anoPublicacao > 2020) {
            console.log(livro.titulo)
        }
    }
}
escreverLivros(biblioteca)