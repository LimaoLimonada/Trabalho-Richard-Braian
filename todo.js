const { linkSync, read } = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let tarefas = []

function BemVindo()
{
console.log('=======================')
console.log(' Seja bem vindo!')
console.log(' LISTA DE TAREFAS ')
}

function menu()
{
console.log('=======================')
console.log('1. Listar Tarefas')
console.log('2. Adicionar Tarefa')
console.log('3. Concluir Tarefa')
console.log('4. Remover Tarefa')
console.log('0. Sair')

interagir()
}

function interagir()
{
    rl.question('Escolha uma opção: ', function (resposta) {
        console.clear()

        switch (parseInt(resposta))
        {
            case 1:
                listarTarefas()
                break

            case 2:
                adicionarTarefa()
                break
            
            case 3:
                concluirTarefa()
                break
            
            case 4:
                deletarTarefa()
                break

            case 0:
                rl.close()
                break
            default:
                menu()
                break
                
        }
    })
}

function listarTarefas()
{
    console.log("| TAREFAS")
    console.table(tarefas)

    menu()
}

function adicionarTarefa(listaNome, listaQuantidade, listaquantidadeFinal, listaPorcentagem)
{
     console.log("| ADICIONAR TAREFA");
     if (listaNome === undefined)
        {
            rl.question('Qual o nome da tarefa?\n', function(listaNome)
            {
                adicionarTarefa(listaNome)
            })
            return
        }

        const existe = tarefas.find((item) => item.nome === listaNome)

        if (existe)
            {
                console.log("Já existe uma tarefa com esse nome.")
                menu()
                return
            }

     if (listaquantidadeFinal === undefined)
        {
            rl.question('Quantas vezes você vai fazer isso?\n', function (listaquantidadeFinal){
                const quantidade = parseInt(listaquantidadeFinal)
                listaQuantidade = 0
                listaPorcentagem = 0
                adicionarTarefa(listaNome, listaQuantidade, quantidade, listaPorcentagem)
            })
            
            return
            
        }

     if (isNaN(listaquantidadeFinal))
        {
            listaQuantidade = 0
            listaquantidadeFinal = 1
            listaPorcentagem = 0
        }

        tarefas.push({
        nome: listaNome,
        quantidade: listaQuantidade + "/" + listaquantidadeFinal,
        progresso: listaPorcentagem + "%"
    })

    menu()
}

function concluirTarefa(listaNome, listaQuantidade, listaquantidadeFinal, listaPorcentagem)
{
    console.log("| CONCLUIR TAREFA")
    console.table(tarefas)
    if(listaNome === undefined) 
    {
        rl.question("Qual o nome do item?\n", function (listaNome) 
        {
            concluirTarefa(listaNome)
        })
        return
    }
    if(listaQuantidade === undefined)
    {
        rl.question("Quantas vezes você fez essa tarefa?\n", function (resposta)
        {
            listaQuantidade = resposta
            concluirTarefa(listaNome, listaQuantidade, listaquantidadeFinal, listaPorcentagem)
        })
        return
    }

    const index = tarefas.findIndex((item) => item.nome === listaNome)

    if(!tarefas[index])
        {
            console.log("Indice inválido.")
            menu()
            return
        }
    
const partes = tarefas[index].quantidade.split("/")
let feito = parseInt(partes[0])
listaQuantidade = parseInt(listaQuantidade)
listaquantidadeFinal = parseInt(partes[1])
const novoTotal = feito + listaQuantidade

if(feito === listaquantidadeFinal)
{
    console.log('Esta tarefa já foi concluída.')
    menu()
    return
}

    else if (novoTotal > listaquantidadeFinal) 
        {
            console.log("Quantidade inválida.")
            menu()
            return
        }
        else
        {

        }

        if(novoTotal === listaquantidadeFinal)
            {
                console.log("Tarefa concluida com sucesso!");
            }
        else
            {
                console.log("Tarefa atualizada com sucesso!")
            }
        
            tarefas[index].quantidade = novoTotal + "/" + listaquantidadeFinal
            tarefas[index].progresso = listaPorcentagem = ((Math.floor((novoTotal / listaquantidadeFinal) * 100)) + "%")

        menu();
}

function deletarTarefa(listaNome)
{
    if (listaNome === undefined) {
        rl.question("Qual o nome da tarefa?\n", function (listaNome) {
            deletarTarefa(listaNome);
        });
        return;
    }

    const index = tarefas.findIndex((item) => item.nome === listaNome);

    if (index === -1) {
            console.log("Índice inválido.");
            menu();
            return;
        }

    tarefas.splice(index,1)
    
    console.log("Item removido com sucesso!");

        menu();
}

function Principal()
{
    console.clear()
    BemVindo()
    menu()
}

Principal()