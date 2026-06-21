let tentativas = 0

function login(){

    const usuarioCorreto = 'renangmail'
    const senhaCorreta = '12345'

    const res = document.querySelector('#res')

    const senha = document.querySelector('#senha').value
    const usuario = document.querySelector('#usuario').value

    if(usuario == '' || senha == ''){
        alert('Preencha todos os campos')
        return
    }

    if(usuario === usuarioCorreto && senha === senhaCorreta){
        res.innerHTML = 'Login com sucesso!'
        window.location.href = 'pag02.html'
        return
    }

    tentativas++

    if(tentativas >= 3){
        res.innerHTML = 'Usuário bloqueado'
        return
    }

    res.innerHTML = `Usuário ou senha inválidos. Tentativas: ${tentativas}`
}