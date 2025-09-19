// 🌊 Guardiões da Lagoa da Telha 🌊
// Criado por [PEDRO NOLAN]

// ----------------- PERGUNTAS ----------------- //
const perguntasFaceis = [
  {q:"Em que cidade fica a Lagoa da Telha?",a:["Iguatu","Fortaleza","Crato"],c:0},
  {q:"A Lagoa da Telha é conhecida por?",a:["Patrimônio natural","Centro comercial","Porto marítimo"],c:0},
  {q:"Qual rio corre próximo a Iguatu?",a:["Jaguaribe","Amazonas","São Francisco"],c:0},
  {q:"Qual povo indígena viveu na região da lagoa?",a:["Quixelôs","Tupinambás","Potiguaras"],c:0},
  {q:"O nome Iguatu significa?",a:["Rio bom ou água boa","Água salgada","Grande lago"],c:0},
  {q:"Antes do aterro, as pessoas usavam a lagoa para?",a:["Lazer e pesca","Mineração","Porto"],c:0},
  {q:"A urbanização desordenada causou?",a:["Enchentes","Tsunamis","Secas eternas"],c:0},
  {q:"O aterro ocorreu em qual década?",a:["1970","1960","1990"],c:0},
  {q:"Animais comuns na lagoa eram?",a:["Peixes e aves","Pinguins","Onças"],c:0},
  {q:"A preservação ambiental ajuda a?",a:["Manter a história viva","Eliminar rios","Aumentar aterros"],c:0},
];

const perguntasMedias = [
  {q:"Quem protestou contra o aterramento na década de 1970?",a:["Moradores e jornalistas","Nenhum grupo","Empresários"],c:0},
  {q:"O assoreamento da lagoa prejudicou?",a:["Qualidade da água","Trânsito urbano","Aviação"],c:0},
  {q:"A impermeabilização do solo resulta em?",a:["Aumento de enchentes","Melhor infiltração","Seca permanente"],c:0},
  {q:"A história da Lagoa da Telha contribui para?",a:["Identidade cultural de Iguatu","Comércio internacional","Mineração"],c:0},
  {q:"Um impacto direto do aterro foi?",a:["Inundações urbanas","Mais turismo","Menos lixo"],c:0},
  {q:"Prática importante para recuperação ambiental:",a:["Plantar espécies nativas","Cobrir com concreto","Queimar vegetação"],c:0},
  {q:"O turismo sustentável pode gerar?",a:["Empregos e renda","Poluição severa","Menos cultura"],c:0},
  {q:"Para reduzir o assoreamento deve-se?",a:["Reflorestar margens","Asfaltar margens","Remover toda vegetação"],c:0},
  {q:"Durante secas, a lagoa abrigava?",a:["Famílias e animais","Navios","Aviões"],c:0},
  {q:"A cidade de Iguatu cresceu em torno de?",a:["A Lagoa da Telha","Uma ferrovia","Um porto"],c:0},
];

const perguntasDificeis = [
  {q:"Em que ano específico iniciou o aterramento segundo registros locais?",a:["1979","1975","1982"],c:0},
  {q:"O protesto de 1979 foi destacado em qual veículo regional?",a:["Jornal A Praça","Diário do Nordeste","Folha de São Paulo"],c:0},
  {q:"Qual prática antrópica agravou o assoreamento?",a:["Desmatamento das margens","Turismo sustentável","Pesca esportiva"],c:0},
  {q:"A Lagoa da Telha teve papel fundamental na formação de?",a:["Iguatu","Icó","Crato"],c:0},
  {q:"Um fator socioeconômico associado ao aterro foi?",a:["Expansão urbana desordenada","Preservação ambiental","Controle rigoroso do solo"],c:0},
  {q:"O desaparecimento da lagoa afetou tradições como?",a:["Festas e relatos orais","Exportação agrícola","Comércio marítimo"],c:0},
  {q:"Medida mais eficaz para restaurar ecossistemas lacustres:",a:["Reflorestamento e drenagem controlada","Asfaltar margens","Aumentar construções"],c:0},
  {q:"A educação ambiental local pode:",a:["Fortalecer memória cultural","Eliminar identidade","Substituir rios"],c:0},
  {q:"A Lagoa da Telha funcionava como área de?",a:["Amortecimento de enchentes","Extração mineral","Usina nuclear"],c:0},
  {q:"O engajamento comunitário é essencial para?",a:["Preservação e revitalização","Aumentar aterros","Ignorar impactos"],c:0},
];

// Mini-histórias para 3 casas
const miniHistorias = [
  "Na década de 1970, moradores protestaram contra o aterramento da Lagoa da Telha.",
  "A Lagoa da Telha foi essencial para a formação da cidade de Iguatu.",
  "O aterro da lagoa causou enchentes frequentes e perda de biodiversidade."
];

// Função de embaralhar
function embaralhar(array){
  for(let i=array.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [array[i],array[j]]=[array[j],array[i]];
  }
  return array;
}

let perguntasRestantes = embaralhar([...perguntasFaceis,...perguntasMedias,...perguntasDificeis]);
let posicao=0;
const totalCasas=30;
let bonus=false;

const obstaculos={};
const especiais=embaralhar([...Array(totalCasas).keys()].slice(1,totalCasas-1)).slice(0,6);
especiais.forEach(idx=>{
  const efeitos=["avancar","voltar","bonus","reiniciar"];
  obstaculos[idx]=efeitos[Math.floor(Math.random()*efeitos.length)];
});

// Escolher 3 casas de história
const casasHistoria = embaralhar([...Array(totalCasas).keys()].slice(1,totalCasas-1)).slice(0,3);

// DOM
const board=document.getElementById("board");
const rollDice=document.getElementById("rollDice");
const diceResult=document.getElementById("diceResult");
const questionBox=document.getElementById("questionBox");
const questionText=document.getElementById("questionText");
const answersDiv=document.getElementById("answers");
const feedback=document.getElementById("feedback");

// Criar tabuleiro
for(let i=0;i<totalCasas;i++){
  const cell=document.createElement("div");
  cell.className="cell";
  cell.innerText=i+1;
  if(obstaculos[i]) cell.style.background="#ffd27f";
  if(casasHistoria.includes(i)) cell.style.background="#b2f0b2";
  board.appendChild(cell);
}
atualizarPlayer();

function atualizarPlayer(){
  board.querySelectorAll(".player").forEach(p=>p.remove());
  const p=document.createElement("div");
  p.className="player";
  board.children[posicao].appendChild(p);
}

function moverPlayer(steps){
  posicao+=steps;
  if(posicao>=totalCasas-1){
    posicao=totalCasas-1;
    vitoria();
  }else{
    aplicarObstaculo();
    atualizarPlayer();
    mostrarPergunta();
  }
}

function aplicarObstaculo(){
  if(obstaculos[posicao]){
    const tipo=obstaculos[posicao];
    switch(tipo){
      case "avancar":
        feedback.textContent="🎉 Casa especial: Avance mais 2!";
        posicao=Math.min(totalCasas-1,posicao+2);
        break;
      case "voltar":
        feedback.textContent="⚠ Casa especial: Volte 2 casas!";
        posicao=Math.max(0,posicao-2);
        break;
      case "bonus":
        feedback.textContent="⭐ Carta bônus: Responda 2 perguntas difíceis seguidas!";
        cartaBonus();
        break;
      case "reiniciar":
        feedback.textContent="🔄 Casa armadilha: Você volta ao início!";
        posicao=0;
        atualizarPlayer();
        break;
    }
  }
  if(casasHistoria.includes(posicao)){
    const historia = miniHistorias[Math.floor(Math.random()*miniHistorias.length)];
    feedback.textContent = "📜 História: " + historia;
  }
}

function cartaBonus(){
  let acertos=0;
  function perguntarDif(){
    if(perguntasDificeis.length===0) perguntasDificeis.push(...perguntasRestantes);
    const atual=perguntasDificeis[Math.floor(Math.random()*perguntasDificeis.length)];
    questionBox.classList.remove("hidden");
    questionText.textContent=atual.q;
    answersDiv.innerHTML="";
    atual.a.forEach((alt,idx)=>{
      const btn=document.createElement("button");
      btn.textContent=alt;
      btn.onclick=()=>{
        if(idx===atual.c){
          acertos++;
          if(acertos===2){
            feedback.textContent="✅ Duas respostas corretas! Avance +1 casa.";
            posicao=Math.min(totalCasas-1,posicao+1);
            atualizarPlayer();
          }else{
            perguntarDif();
          }
        }else{
          feedback.textContent="❌ Errou! Volte 5 casas.";
          posicao=Math.max(0,posicao-5);
          atualizarPlayer();
        }
      };
      answersDiv.appendChild(btn);
    });
  }
  perguntarDif();
}

function mostrarPergunta(){
  if(perguntasRestantes.length===0) perguntasRestantes=embaralhar([...perguntasFaceis,...perguntasMedias,...perguntasDificeis]);
  const atual=perguntasRestantes.pop();
  questionBox.classList.remove("hidden");
  questionText.textContent=atual.q;
  answersDiv.innerHTML="";
  atual.a.forEach((alt,idx)=>{
    const btn=document.createElement("button");
    btn.textContent=alt;
    btn.onclick=()=>{
      if(idx===atual.c){
        feedback.textContent=`✅ Correto!`;
      }else{
        feedback.textContent="❌ Errado! Volte uma casa.";
        posicao=Math.max(0,posicao-1);
        atualizarPlayer();
      }
    };
    answersDiv.appendChild(btn);
  });
}

function vitoria(){
  board.querySelectorAll(".player").forEach(p=>p.remove());
  const winMsg=document.createElement("div");
  winMsg.className="win";
  winMsg.innerHTML=`🏆 Parabéns! Você completou as ${totalCasas} casas!<br>
  🎁 Prêmio: Guardião Supremo da Lagoa da Telha!<br>
  Criado por <strong>[PEDRO NOLAN]</strong>`;
  board.appendChild(winMsg);
  questionBox.classList.add("hidden");
}

rollDice.addEventListener("click",()=>{
  feedback.textContent="";
  const dice=Math.floor(Math.random()*3)+1;
  diceResult.textContent=`🎲 Você rolou ${dice}`;
  moverPlayer(dice);
});