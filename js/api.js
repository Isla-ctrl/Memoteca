// constante q amarzena um objeto literal. Agrupa funções e serviços de comunicação com o backend
const api = { 
    // async define um método assincrono para a função, permitindo usar o await, garantindo que retorne a promise (como se falasse 'isso vai demorar, então não tenha pressa')
    async buscarPensamentos() {
        //bloco de tratamento de exceções, oq puder causar uma falha de execução ou erro de rede é colocado dentro desse bloco.
        try {
            //requisição http assincrona para o endpoint descrito(do tipo GET) com o fetch
            //await trava o codigo ate o servidor responder, senão o computador seria mais rapido
            //quando o servidor repsonder, o resultado é guardado na variavel.
            const response = await fetch('http://localhost:3000/pensamentos')
            // o método .json() converte a resposta http para um objeto/array javascript
            //o .json() entrega uma promise, e o await espera pela entrega, então o return entrega o resultado finalizado para quem chamou o método
            return await response.json()
        }
        //captura qualquer exceção ou erro de rede ocorrido durante o bloco try, e devolve uma mensagem de erro na requisição
        catch {
            alert('Erro ao buscar pensamentos')
            //uso do throw para parar o programa, assim evita bugs em cadeia e cria uma mensagem personalizada.
            throw error
        }
    }
}
//exporta o objeto api, permitindo que outros arquivos do projeto importem e reutilizem esses métodos.
export default api;