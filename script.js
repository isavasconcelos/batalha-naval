const NUM_ROWS = 10;
const NUM_COLS = 10;
const IMAGENS_DISPONIVEIS = [
    '/imagens/Wave.png',
    '/imagens/Ship-1.png',
    '/imagens/Ship-2.png',
    '/imagens/Ship-3.png',
    '/imagens/bomba.png'
];

let matrizJogo = [];
let score = 10;
let vidas = 3;


function gerarMatriz() {
    const matriz = [];
    for (let i = 0; i < NUM_ROWS; i++) {
        const linha = [];
        for (let j = 0; j < NUM_COLS; j++) {
            const index = Math.floor(Math.random() * IMAGENS_DISPONIVEIS.length);
            linha.push(IMAGENS_DISPONIVEIS[index]);
        }
        matriz.push(linha);
    }
    return matriz;
}


function criarTabela() {
    const tableDiv = document.getElementById('table-container');
    const table = document.createElement('table');
    
    document.body.classList.add('game-active');
    document.querySelector('.title-container').classList.add('hidden');

    matrizJogo = gerarMatriz();

    for (let i = 0; i < NUM_ROWS; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < NUM_COLS; j++) {
            const cell = document.createElement('td');
            const imagem = document.createElement('img');
            
            imagem.src = '/imagens/Fire-icon.png';
            imagem.onclick = function () {
                atirar(this, i, j);
            };

            cell.appendChild(imagem);
            row.appendChild(cell);
        }
        table.appendChild(row);
    }

    tableDiv.appendChild(table);


    document.querySelector('.game-section').classList.remove('hidden');
    document.querySelector('.restart-button').classList.remove('hidden');
    document.querySelector('.game-stats').classList.remove('hidden');
    document.querySelector('.start-button').classList.add('hidden');
}


function atirar(elementoImg, x, y) {
    const caminhoImagem = matrizJogo[x][y];
    elementoImg.src = caminhoImagem;
    elementoImg.onclick = null;

    atualizarScore(caminhoImagem);
    atualizarVidas(caminhoImagem); 
    verificarFimDeJogo();
}


function atualizarScore(imagem) {
    if (imagem === '/imagens/bomba.png') {
        score -= 5;
    } else if (imagem === '/imagens/Ship-1.png') {
        score += 10;
    } else if (imagem === '/imagens/Ship-2.png') {
        score += 20;
    } else if (imagem === '/imagens/Ship-3.png') {
        score += 30;
    }

    if (score <= 0) {
        redirecionarParaPagina();
    }

    document.getElementById("score").textContent = "Pontuação: " + score;
}


function atualizarVidas(imagem) {
    if (imagem === '/imagens/bomba.png') {
        vidas -= 1;
        document.getElementById("vidas").textContent = "Vidas: " + vidas;

        if (vidas <= 0) {
            redirecionarParaPagina();
        }
    }
}


function verificarFimDeJogo() {
    let barcosRestantes = 0;

    for (let i = 0; i < NUM_ROWS; i++) {
        for (let j = 0; j < NUM_COLS; j++) {
            const item = matrizJogo[i][j];
            if (item.includes('Ship')) {
                barcosRestantes++;
            }
        }
    }

    if (barcosRestantes === 0) {
        redirecionarParaPagina();
    }
}

function redirecionarParaPagina() {
    window.location.href = 'jogo.html';
}
