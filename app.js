'use strict'

async function buscarAlunos(alunos) {
    const url = `https://lion-school-phbo.onrender.com/${alunos}`
    const response = await fetch(url);
    const imagens = await response.json();

    if (imagens.status !== "success"){
        
    }
}