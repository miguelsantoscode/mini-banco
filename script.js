const depositar = document.querySelector('.depositar')
const saldo = document.querySelector('.saldo')
const deposito = document.querySelector('.paragrafoDeposito')
const saque = document.querySelector('.paragrafoSaque')
const sacar = document.querySelector('.sacar')
const agora = new Date();


 const data = agora.toLocaleDateString("pt-BR");

  
  const hora = agora.toLocaleTimeString("pt-BR");

let valorSaldo = 0 


depositar.addEventListener('click' , () =>{
    const input = document.querySelector('.input').value
  
  

  
if (input !== "") {
    valorSaldo += Number(input)
    saldo.innerHTML = `<p>Saldo Atual : <strong style="color : green;">R$ ${valorSaldo}</strong>,00</p>`
}

if(deposito.innerHTML !== "")

deposito.innerHTML += `<p>Deposito | R$ ${input},00 | ${data}  ${hora}`

})



sacar.addEventListener('click' , () =>{
 const input = document.querySelector('.input').value

if( input !== ""){
    valorSaldo -= Number(input)
     saldo.innerHTML = `<p>Saldo Atual : <strong style="color : green;">R$ ${valorSaldo}</strong>,00</p>`
}

saque.innerHTML += `<p>Saque | R$ ${input},00 | ${data}  ${hora}`

})