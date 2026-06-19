const botao=document.getElementById('meubotao');
const paragrafo=document.getElementById('mensagem');
botao.onclick=function(){
  paragrafo.innerHTML='Botao foi clicado';
  paragrafo.style.color='red';
}