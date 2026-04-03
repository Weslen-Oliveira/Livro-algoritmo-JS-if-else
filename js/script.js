const formulario = document.getElementById('frm');
const media = document.getElementById('mediaNota');
const situacao = document.getElementById('situacaoAluno');
const btn = document.getElementById('btnVerNota');

btn.addEventListener('click', () => {
    //Entrada de dados 
    const nomeAluno = formulario.nomeAluno.value;
    const nota1 = Number(formulario.nota1.value);
    const nota2 = Number(formulario.nota2.value);

    //Processamento de dados
    const mediaAluno = (nota1 + nota2) / 2;

    
    //Saída de dados
    if(mediaAluno < 5){

        media.textContent =  `Média: ${mediaAluno.toFixed(2)} `;
        media.classList.add('reprovado');
        situacao.textContent = `Situação: ${nomeAluno} está reprovado.`;
        situacao.classList.add('reprovado');

    }else if(mediaAluno >= 5 && mediaAluno < 7){

        media.textContent =  `Média: ${mediaAluno.toFixed(2)} `;
        media.classList.add('recuperacao');
        situacao.textContent = `Situação: ${nomeAluno} está em recuperação.`;
        situacao.classList.add('recuperacao');
        
    }else{

        media.textContent =  `Média: ${mediaAluno.toFixed(2)} `;
        media.classList.add('aprovado');
        situacao.textContent = `Situação: ${nomeAluno} está aprovado.`;
        situacao.classList.add('aprovado');

    }

    formulario.nomeAluno.value = '';
    formulario.nota1.value = '';
    formulario.nota2.value = '';

})

