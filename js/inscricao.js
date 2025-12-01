document.addEventListener("DOMContentLoaded", function() {
    
    const eventos = {
        '1': { nome: "GP de Interlagos 2025", descricao: "A corrida mais aguardada do ano no templo do automobilismo.", vagas: 100, valor: 850.00 },
        '2': { nome: "Workshop Mecânica Ferrari", descricao: "Aprenda com os engenheiros da Scuderia.", vagas: 10, valor: 1200.00 },
        3: { nome: "Palestra: Lewis Hamilton", descricao: "Superação e foco com o heptacampeão.", vagas: 0, valor: 300.00 },
        4: { nome: "Simulador Red Bull Racing", descricao: "Experiência imersiva no cockpit oficial.", vagas: 25, valor: 150.00 },
        5: { nome: "Pit Stop Challenge", descricao: "Desafie sua equipe para trocar pneus em segundos.", vagas: 5, valor: 80.00 },
    };

    const selectEvento = document.getElementById("select_evento");
    const containerFormulario = document.getElementById("container_formulario");
    const form = document.getElementById('formulario_inscricao');
    const infoDiv = document.createElement("div");
    
    infoDiv.style.display = 'none';
    infoDiv.style.background = "rgba(255,255,255,0.1)";
    infoDiv.style.border = "1px solid rgba(255,255,255,0.2)";
    infoDiv.style.color = "#fff";
    infoDiv.classList.add("alert", "mt-4", "shadow");

    containerFormulario.insertBefore(infoDiv, form); 

    selectEvento.addEventListener("change", function() {
        const eventoSelecionado = eventos[this.value];
        if (!eventoSelecionado) {
             infoDiv.style.display = 'none';
             return;
        }

        infoDiv.style.display = 'block';
        infoDiv.className = "alert mt-4 shadow";

        if(eventoSelecionado.vagas > 0) {
            infoDiv.style.borderLeft = "5px solid #00ff00";
        } else {
            infoDiv.style.borderLeft = "5px solid var(--vermelho-f1)";
        }

        infoDiv.innerHTML = `
            <h4 class="alert-heading fw-bold" style="font-family: 'Montserrat'">${eventoSelecionado.nome}</h4>
            <p style="opacity: 0.9">${eventoSelecionado.descricao}</p>
            <hr style="border-color: rgba(255,255,255,0.3)">
            <div class="d-flex justify-content-between fw-bold">
                <span>Vagas no Grid: <span style="color: ${eventoSelecionado.vagas > 0 ? '#00ff00' : 'var(--vermelho-f1)'}">${eventoSelecionado.vagas}</span></span>
                <span>Investimento: R$ ${eventoSelecionado.valor.toFixed(2)}</span>
            </div>
        `;
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const eventoId = selectEvento.value;

        if (!eventoId) {
            alert("Ei piloto, selecione um evento primeiro!");
            return;
        }

        const evento = eventos[eventoId];
        
        if (evento.vagas === 0) {
            alert("Bandeira Vermelha! Este evento está lotado.");
            return;
        }

        infoDiv.className = "alert mt-4 text-center";
        infoDiv.style.background = "rgba(0, 255, 0, 0.15)";
        infoDiv.style.border = "2px solid #00ff00";
        infoDiv.style.color = "#00ff00";
        
        infoDiv.innerHTML = `
            <h2 class="fst-italic">🏁 POLE POSITION! 🏁</h2>
            <p class="lead">Sua inscrição para <strong>${evento.nome}</strong> foi confirmada.</p>
            <p>Prepare seu macacão. Nos vemos na pista!</p>
        `;
        
        document.getElementById("btn_envia_formulario_inscricao").style.display = 'none';
        selectEvento.disabled = true;
    });
});