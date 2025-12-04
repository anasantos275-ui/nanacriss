// Array com os dados dos membros do BTS
const membrosBTS = [
    {
        nome: "RM",
        nomeCompleto: "Kim Nam-joon",
        funcao: "Líder, Rapper Principal",
        curiosidade: "Tem um QI de 148 e aprendeu inglês assistindo 'Friends'.",
        imagem: "rm.jpg" // Coloque uma imagem chamada 'rm.jpg' na pasta 'imagens'
    },
    {
        nome: "Jin",
        nomeCompleto: "Kim Seok-jin",
        funcao: "Vocalista, Visual",
        curiosidade: "O membro mais velho. É conhecido por ser o 'Worldwide Handsome'.",
        imagem: "jin.jpg"
    },
    {
        nome: "SUGA",
        nomeCompleto: "Min Yoon-gi",
        funcao: "Rapper, Produtor",
        curiosidade: "Também é conhecido pelo nome solo 'Agust D'. Produz muitas faixas do grupo.",
        imagem: "suga.jpg"
    },
    {
        nome: "J-Hope",
        nomeCompleto: "Jung Ho-seok",
        funcao: "Rapper, Dançarino Principal",
        curiosidade: "Um dos membros mais otimistas e conhecidos como o 'raio de sol' do grupo.",
        imagem: "jhope.jpg"
    },
    {
        nome: "Jimin",
        nomeCompleto: "Park Ji-min",
        funcao: "Vocalista Principal, Dançarino",
        curiosidade: "Estudou dança contemporânea antes de se juntar ao grupo.",
        imagem: "jimin.jpg"
    },
    {
        nome: "V",
        nomeCompleto: "Kim Tae-hyung",
        funcao: "Vocalista, Visual",
        curiosidade: "Possui uma voz grave marcante (barítono) e também é ator.",
        imagem: "v.jpg"
    },
    {
        nome: "Jung Kook",
        nomeCompleto: "Jeon Jung-kook",
        funcao: "Vocalista Principal, Dançarino, Maknae",
        curiosidade: "É o membro mais novo ('maknae') e é conhecido por ser talentoso em quase tudo.",
        imagem: "jungkook.jpg"
    }
];

// Função para criar o HTML do cartão de um membro
function criarCartaoMembro(membro) {
    return `
        <div class="cartao-membro">
            <img src="imagens/${membro.imagem}" alt="Foto de ${membro.nome}">
            <h3>${membro.nome}</h3>
            <p><strong>Nome Completo:</strong> ${membro.nomeCompleto}</p>
            <p><strong>Função:</strong> ${membro.funcao}</p>
            <p><strong>Curiosidade:</strong> ${membro.curiosidade}</p>
        </div>
    `;
}

// Pega o elemento onde os membros serão exibidos
const listaMembrosContainer = document.getElementById('lista-membros');

// Loop para adicionar cada membro ao HTML
membrosBTS.forEach(membro => {
    // Adiciona o HTML do cartão de cada membro ao container
    listaMembrosContainer.innerHTML += criarCartaoMembro(membro);
});

// Exemplo de interatividade JavaScript simples: Mensagem de boas-vindas
window.onload = function() {
    console.log("Bem-vindo ao site do BTS, ARMY!");
    // Você poderia adicionar um pop-up de boas-vindas aqui, por exemplo.
    // alert("Borahae! Bem-vindo ao site do BTS!"); 
};
