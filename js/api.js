const URL_BASE = 'http://localhost:3000'

// constante q amarzena um objeto literal. Agrupa funções e serviços de comunicação com o backend
const api = { 
    // async define um método assincrono para a função, permitindo usar o await, garantindo que retorne a promise (como se falasse 'isso vai demorar, então não tenha pressa')
    async buscarPensamentos() {
        //bloco de tratamento de exceções, oq puder causar uma falha de execução ou erro de rede é colocado dentro desse bloco.
        try {
            //requisição http assincrona para o endpoint descrito(do tipo GET) com o fetch
            //await trava o codigo ate o servidor responder, senão o computador seria mais rapido
            //quando o servidor repsonder, o resultado é guardado na variavel.
            const response = await fetch(`${URL_BASE}/pensamentos`)
            // o método .json() converte a resposta http para um objeto/array javascript
            //o .json() entrega uma promise, e o await espera pela entrega, então o return entrega o resultado finalizado para quem chamou o método
            return await response.json()
        }
        //captura qualquer exceção ou erro de rede ocorrido durante o bloco try, e devolve uma mensagem de erro na requisição
        catch(error) {
            alert('Erro ao buscar pensamentos')
            //uso do throw para parar o programa, assim evita bugs em cadeia e cria uma mensagem personalizada.
            throw error
            
        }
    },

    async salvarPensamento(pensamento) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos`, {
                //método para explicitar ao computador que quero postar um pensamento
                method: 'POST',
                //headers é o cabeçalho fora do meu pacote de envio, ao definir o tipo do conteudo eu aviso a minha aplicação para ler o conteudo em formato json
                headers: {
                    'Content-Type': 'application/json'
                },
                //body é o corpo, possui os dados reais. porem é preciso formatar o objeto javascript para uma linha de texto corrido(é assim que servidores e computadores conversam, trafegando texto puro)
                body: JSON.stringify(pensamento)
            })
            return await response.json()
        }
        catch(error) {
            alert('Erro ao salvar pensamento')
            throw error
        }
    },

    async buscarPensamentoPorId(id) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${id}`)
            return await response.json()
        }
        catch(error) {
            alert('Erro ao buscar pensamento')
            throw error
        }
    },

    async editarPensamento(pensamento) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${pensamento.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pensamento)
            })
            return await response.json()
        }
        catch(error) {
            alert('Erro ao editar pensamento')
            throw error
        }
    },

    async excluirPensamento(id) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${id}`, {
                method: 'DELETE'
            })
        }
        catch {
            alert('Erro ao excluir pensamento')
            throw error
        }
    }
}
//exporta o objeto api, permitindo que outros arquivos do projeto importem e reutilizem esses métodos.
export default api;


//uso do AXIOS

/*const api = { 

    async buscarPensamentos() {
        
        try {
            const response = await axios.get(`${URL_BASE}/pensamentos`)
            return await response.data
        }
        catch(error) {
            alert('Erro ao buscar pensamentos')
            throw error 
        }
    },

    async salvarPensamento(pensamento) {
        try {
            const response = await axios.post(`${URL_BASE}/pensamentos`, pensamento)
            return await response.data
        }
        catch(error) {
            alert('Erro ao salvar pensamento')
            throw error
        }
    },

    async buscarPensamentoPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/pensamentos/${id}`)
            return await response.data
        }
        catch(error) {
            alert('Erro ao buscar pensamento')
            throw error
        }
    },

    async editarPensamento(pensamento) {
        try {
            const response = await axios.put(`${URL_BASE}/pensamentos/${pensamento.id}`, pensamento)
            return await response.data
        }
        catch(error) {
            alert('Erro ao editar pensamento')
            throw error
        }
    },

    async excluirPensamento(id) {
        try {
            const response = await axios.delete(`${URL_BASE}/pensamentos/${id}`)
        }
        catch {
            alert('Erro ao excluir pensamento')
            throw error
        }
    }
}*/