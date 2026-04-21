const fs = require("fs")
const readline = require('readline/promises');
const path = require("path")
const { stdin: input, stdout: output } = require('process');
const rl = readline.createInterface({ input, output }) //Shorthand Property Name

const tasks_json = path.join(__dirname,"tasks.json")
const seqId = path.join(__dirname,"seqId.txt")
const action = process.argv[2]

const fileExists = (file) => {
    if (!fs.existsSync(file)) {
        fs.writeFileSync(file, '[]', 'utf8')
        console.log("Arquivo criado com sucesso!")
    }
}

const incrementId = () => {
    if (!fs.existsSync(seqId)) {
        fs.writeFileSync(seqId, '0', 'utf8')
    } else {
        const seq =  Number(fs.readFileSync(seqId, 'utf-8')) + 1
        fs.writeFileSync(seqId, seq.toString(), 'utf-8')

    }
}

const ins = async () => {
    let status
    const description = await rl.question("Description: ")
    const status_question = await rl.question("1 -> Pendente" + "\n" + "2 -> Concluída" + "\nStatus: ")
    rl.close()

    fileExists(tasks_json)
    const tasksContent = fs.readFileSync(tasks_json, 'utf-8')
    const tasksContentParse = JSON.parse(tasksContent)

    incrementId()

    const id = Number(fs.readFileSync(seqId, 'utf-8'))

    switch(status_question) {
        case "1":
            status = "Pendente"
            break
        case "2":
            status = "Concluída"
            break
        default:
            console.error("Status incorreto!")
            process.exit(1)
    }

    const data = {
        id,
        description,
        status
    }
        
    tasksContentParse.push(data)

    fs.writeFileSync(tasks_json, JSON.stringify(tasksContentParse, null, 2))
    console.log("Task salva!")
}

const read = async () => {

    const tasksContent = fs.readFileSync(tasks_json, 'utf-8')
    const tasksContentParse = JSON.parse(tasksContent)

    const statusFilter = await rl.question("0 -> Todos" + "\n" + "1 -> Pendente" + "\n" + "2 -> Concluída" + "\nstatus: ")
    rl.close()
    switch(statusFilter) {
        case "0":
            console.log(tasksContentParse)
            break
        case "1":
            console.log(tasksContentParse.filter(i => i.status === "Pendente"))
            break
        case "2":
            console.log(tasksContentParse.filter(i => i.status === "Concluída"))
            break
        default:
            console.log("Opção Inválida!")
            break
    }
}

const upd = async () => {

    const jsonParser = JSON.parse(fs.readFileSync(tasks_json, 'utf-8'))
    const id = await rl.question("Informe o id: ")

    for (let task of jsonParser) {
        if (task.id == id) {
            let status
            const description = await rl.question("Descrição: ")
            const statusQuestion = await rl.question("1 -> Pendente" + "\n" + "2 -> Concluída" + "\nStatus: ")
            
            rl.close()
            switch(statusQuestion) {
                case "1":
                    status = "Pendente"
                    break
                case "2":
                    status = "Concluída"
                    break
                default:
                    console.error("Status incorreto!")
                    process.exit(1)
            }
            task.description = description
            task.status = status
            break
        } else if (id < 0 || id > jsonParser.length) {
            console.log("id inválido!")
            process.exit(1)
        }
    }
    fs.writeFileSync(tasks_json, JSON.stringify(jsonParser, null, 2))
    console.log("Task atualizada!")
}

const del = async () => {
    const jsonParser = JSON.parse(fs.readFileSync(tasks_json, 'utf-8'))
    const id = await rl.question("Informe o id: ")
    rl.close()

    const jsonRemoved = jsonParser.filter((task) => {
        return task.id != id
    })
    fs.writeFileSync(tasks_json, JSON.stringify(jsonRemoved, null, 2))
    console.log("Task removida!")
}

switch(action) {
    case "1":
        console.log("Cadastrar task")
        ins()
        break
    case "2":
        console.log("Exibir task")
        read()
        break
    case "3":
        console.log("Atualizar task")
        upd()
        break
    case "4":
        console.log("Remover task")
        del()
        break
    default:
        console.log("Opção inválida!")
        process.exit(1)
}