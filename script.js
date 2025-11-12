function gerarMatriz() {
    var matriz = [];
    var imagensDisponiveis = ['/imagens/Wave.png', '/imagens/Ship-1.png', '/imagens/Ship-2.png', '/imagens/Ship-3.png', '/imagens/bomba.png'];

    for (let i = 0; i < 10; i++) {
        matriz.push([]);
        for (let j = 0; j < 10; j++) {
            let index = Math.floor(Math.random() * imagensDisponiveis.length);
            matriz[i].push(imagensDisponiveis[index]);
        }
    }

    return matriz;
}


var imagens = gerarMatriz();

function atirar(x, y) {
    var imagemClicada = document.querySelector('table tr:nth-child(' + (x+1) + ') td:nth-child(' + (y+1) + ') img');
    var caminhoImagem = imagens[x][y];
    imagemClicada.src = caminhoImagem;
    atualizarScore(caminhoImagem);
    atualizarVidas(caminhoImagem); 
    acabouBarcos(caminhoImagem)
}

var numRows = 10;
var numCols = 10;


function criarTabela() {
    var tableDiv = document.getElementById('table-container'); 
    var table = document.createElement('table'); 

    for (var linha = 0; linha < numRows; linha++) {
        var row = document.createElement('tr'); 
        for (var coluna = 0; coluna < numCols; coluna++) {
            var cell = document.createElement('td'); 
            var imagem = document.createElement('img');
            imagem.src = '/imagens/Fire-icon.png';
            (function (linha, coluna) {
                imagem.onclick = function () {
                    atirar(linha, coluna);
                };
            })(linha, coluna);

            cell.appendChild(imagem);
            row.appendChild(cell);
        }
        table.appendChild(row);
    }

    tableDiv.appendChild(table);

    document.querySelector('.restart-button').classList.remove('hidden');
    document.querySelector('.start-button').classList.add('hidden');
    document.querySelector('.image-section').classList.add('hidden');
}


function redirecionarParaPagina() {
    window.location.href = 'jogo.html';
}
function acabouBarcos(imagem) {
    var countBarcos = 0;

    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            if (imagens[i][j] !== 'bomba.png' && imagens[i][j] !== 'Fire-icon.png') {
                countBarcos++;
            }
        }
    }

    if (countBarcos === 0) {
        window.location.href = 'jogo.html';
    }
}



// SCORE

var score = 10;
function atualizarScore(imagem) {
    if (imagem === '/imagens/bomba.png') {
        score -= 5;
    } else if (imagem === '/imagens/Ship-1.png') {
        score += 10;
    } else if (imagem === '/imagens/Ship-2.png') {
        score += 20;
    } else if (imagem === '/imagens/Ship-3.png') {
        score += 30;
    };

    if (score <= 0) {
        window.location.href = 'jogo.html';
    }

    document.getElementById("score").textContent = "Score: " + score;
}

//VIDAS
var vidas = 3; 


function atualizarVidas(imagem) {
    if (imagem === '/imagens/bomba.png') {
       vidas -= 1; 

        atualizarExibicaoVidas(); 
        if (vidas <= 0) {
            window.location.href = 'jogo.html';
        }
    }
}

function atualizarExibicaoVidas() {
    document.getElementById("vidas").textContent = "Vidas: " + vidas;
}
