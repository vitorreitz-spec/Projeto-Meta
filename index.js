const { input, select, checkbox} = require('@inquirer/prompts');

console.log("=== 📱Sistema de Metas Pessoais ===");
console.log("Bem-vindo ao sistema de metas pessoais!");

let metas = []


function limparTela() {
    console.clear();
}


function mostrarMensagem(mensagem) {
    console.log(`${mensagem}`);
}

async function mostrarMenu() {
    const opcao = await select({
        message: "O que você gostaria de fazer?",
        choices: [
            { name: "Adicionar nova meta", value: "adicionar" },
            { name: "Mostrar todas as metas", value: "mostrar" },
            { name: "Marcar metas como alcançadas", value: "marcar" },
            { name: "Ver metas realizadas", value: "realizadas" },
            { name: "Ver metas abertas", value: "abertas" },
            { name: "Deletar metas", value: "deletar" },
            { name: "Sair", value: "sair" }
        ]
    });

    return opcao;
}

async function executarAcao(opcao) {
    switch (opcao) {
        case "adicionar": 
            await adicionarMeta();
            break;
        case "mostrar":
            await mostrarMetas();
            break;
        case "marcar":
            await marcarMetas();
            break;
        case "realizadas":
            await metasRealizadas();
            break;
        case "abertas":
            await metasAbertas();
            break;
        case "sair":
            console.log("Saindo do sistema. Até mais! 👋🏽");
            break;
        case "deletar":
            await deletarMetas();
            break;
        default:
            console.log("Opção inválida. Tente novamente. ❌");
    }
}


async function iniciar() {
    limparTela();
    mostrarMensagem("=== 📱Sistema de Metas Pessoais ===");

    while (true) {
        const opcao = await mostrarMenu();

        if (opcao === "sair") {
            await executarAcao(opcao);
            limparTela();
            mostrarMensagem("Até mais! 👋🏽");
            break;
        }

        await executarAcao(opcao);
    }
}

async function adicionarMeta() {
    const descricao = await input({
      message: "Digite sua nova meta pessoal:"
    });
  
    if (descricao.length === 0) {
      mostrarMensagem("❌ Meta inválida. Tente novamente.");
      return;
    }
  
    const novaMeta = {
      value: descricao,
      checked: false
    }
  
    metas.push(novaMeta);
  
    mostrarMensagem("✅ Meta adicionada com sucesso!");
  }

async function mostrarMetas() {
    if (metas.length === 0) {
        mostrarMensagem("❌Não existem metas cadastradas.");
        return;
    }

    console.log("Suas Metas Pessoais:");
    metas.forEach((meta, index) => {
        const status = meta.checked ? "[x]" : "[ ]";
        console.log(`${status} ${index + 1}. ${meta.value}`);
    });
}


async function marcarMetas() {
    if (metas.length === 0) {
        mostrarMensagem("❌Não existem metas cadastradas.");
        return;
    }

    const metasSelecionadas = await checkbox({
        message: "Selecione as metas que você já alcançou: ",
        choices: metas.map(meta => 
        ({ name: meta.value,
            value: meta.value,
            checked: meta.checked
        })),

    });
    metasSelecionadas.forEach(metaSelecionada => {
        const meta = metas.find(m => m.value === metaSelecionada);
        if (meta) {
            meta.checked = true;
        }
    });

    mostrarMensagem("✅ Metas atualizadas com sucesso!");
}

async function metasRealizadas() {
    const realizadas = metas.filter(meta => meta.checked);

    if (realizadas.length === 0) {
        mostrarMensagem("❌Nenhuma meta foi alcançada ainda.");
        return;
    }

    console.log("Metas Alcançadas:")
    realizadas.forEach((meta, index) => {
        console.log(`${index + 1}. ${meta.value}`);
    });

    mostrarMensagem(`Parabéns! Você alcançou ${realizadas.length} metas! 🎉`);

}

    async function metasAbertas() {
    const abertas = metas.filter(meta => !meta.checked);

    if (abertas.length === 0) {
        mostrarMensagem("❌Todas as metas foram alcançadas.");
        return;
    }

    console.log("Metas Abertas: ")
    abertas.forEach((meta, index) => {
        console.log(`${index + 1}. ${meta.value}`);
    });

    mostrarMensagem(`Você ainda tem ${abertas.length} meta(s) a serem alcançadas!`);
}

async function deletarMetas() {
    if (metas.length === 0) {
        mostrarMensagem("❌Não existem metas cadastradas!");
        return;
    }

    const metasParaDeletar = await checkbox({
        message: "Selecione as metas que deseja deletar: ",
        choices: metas.map(meta => 
        ({ name: meta.value,
            value: meta.value,
            checked: meta.checked
        })),
    });

    if(metasParaDeletar.length === 0) {
        mostrarMensagem("❌Nenhuma meta selecionada para deletar.");
        return;
    }

    metasParaDeletar.forEach(metaParaDeletar => {
        metas = metas.filter(meta => meta.value !== metaParaDeletar);
    });

    mostrarMensagem("✅ Metas deletadas com sucesso!");
}

iniciar();