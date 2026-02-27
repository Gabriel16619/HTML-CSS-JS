'use strict'

const sessao1 = document.getElementById("sessao1") 
const sessao2 = document.getElementById("sessao2") 
const sessao3 = document.getElementById("sessao3") 

async function buscarAlunos(id) {
    const url = `https://lion-school-phbo.onrender.com/alunos?curso_id=${id}`
    const response = await fetch(url);
    const imagens = await response.json();
    return imagens;
}

const botaoDs = document.getElementById("botaoDs");
botaoDs.addEventListener("click", function(){
sessao1.style.display="none"
sessao2.style.display="flex"
verAlunos(1)
})
   
const botaoRedes = document.getElementById("botaoRedes");
botaoRedes.addEventListener("click", function(){
    sessao1.style.display="none"
    sessao2.style.display="flex"
    verAlunos(2)
})

async function verAlunos(id) {

    const alunos = await buscarAlunos(id)
    
    alunos.forEach((alunos ) =>{
        const div = document.createElement("div")
        div.classList.add(alunos);

        const imagens = document.createElement("imagens")
        imagens.src = alunos.foto;

        const texto = document.createElement("texto");
        texto.textContent = alunos.nome.toUpperCase();

        div.append(imagens, texto);
        box_aluno.append(div)

        div.addEventListener("click", function(){
            mostrarInformacoesAlunos(alunos.id);

        box_aluno.style.display = "none"
        box_cursos.style.display = "flex"
        
        })
    })
}

async function infoAluno(alunosId) {
    const url = `https://lion-school-phbo.onrender.com/alunos/${alunosId}`
    const response = await fetch(url);
    const dados = await response.json();

    return dados
    
}

// async function mostrarInfoaluno(idAluno) {
//     box_aluno.replaceChildren();
// }


