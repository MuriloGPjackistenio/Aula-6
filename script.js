/*const usuario = {     Salvar infos em um arquivo const(variavel)
    nome: "murilo",
    idade: 13,
    sayHello: function () {
        console.log("olá")
    }
}

console.log(usuario.nome) */


import * as fs from 'node:fs/promises'
import { isArgumentsObject } from 'node:util/types'
// const entrada = await fs.readFile('package.json', 'utf-8')  *ler o json.package


/*  await fs.writeFile('data.json', 'arquivo de dados')

const data = fs.readFile('data.json', 'utf-8')
console.log(data) */

// C R U D = Creat Read Update Delete(criar, ler, atualizar, deletar{como o instagram})

const caminho = './data.json'
async function lerBanco() {
    try {
        const dados = await fs.readFile(caminho, 'utf-8')
        return [JSON.parse(dados)]
    } catch (error) {
        return []
    }
}

async function salvarBanco(lista) {
    const texto = JSON.stringify(lista, null, 2)
    await fs.writeFile(caminho, texto)
}

async function inserirItem(nome, categoria, quantidade) {
    const inventario = await lerBanco()
    const item = {
        id: Date.now(),
        nome,
        categoria,
        quantidade
    }
    inventario.push(item)
    await salvarBanco(inventario)
    console.log(`item ${item} adicionado ao inventário`)
}

inserirItem('Armadura de Esmeralda do devorador de almas e ferro derrubado do destruidos de ecossitemas', 'Armaduras', 2)