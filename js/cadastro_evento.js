document.addEventListener("DOMContentLoaded", function() {
    const formCadastro = document.getElementById("formulario_evento");
    const btnCancelar = document.getElementById("btn_cancelar");

    if(btnCancelar) {
        btnCancelar.addEventListener("click", function(e) {
            e.preventDefault();
            if(confirm("Tem certeza que deseja abandonar os boxes? Os dados não salvos serão perdidos.")) {
                window.location.href = "index.html";
            }
        });
    }

    formCadastro.addEventListener("submit", function(e) {
        e.preventDefault();
        
        var nome = document.getElementById("nome").value;
        var dataInicio = new Date(document.getElementById("data_inicio").value);
        var dataFim = new Date(document.getElementById("data_fim").value);
        var valor = parseFloat(document.getElementById('valor').value);
        
        if (dataFim < dataInicio) {
            alert("Erro no Pit Wall: A bandeirada (fim) não pode ser antes da largada (início)!");
            document.getElementById("data_fim").classList.add("is-invalid");
            return;
        } else {
             document.getElementById("data_fim").classList.remove("is-invalid");
        }

        if (isNaN(valor) || valor < 0) {
            alert("O valor do ingresso é inválido.");
            return;
        }

        console.log("Tentativa de Cadastro: " + nome);
        
        const feedback = document.createElement("div");
        feedback.style.position = "fixed";
        feedback.style.top = "20px";
        feedback.style.left = "50%";
        feedback.style.transform = "translateX(-50%)";
        feedback.style.zIndex = "9999";
        feedback.style.background = "rgba(0,0,0,0.9)";
        feedback.style.borderLeft = "5px solid #00ff00";
        feedback.style.color = "white";
        feedback.style.padding = "20px 30px";
        feedback.style.borderRadius = "8px";
        feedback.style.boxShadow = "0 10px 30px rgba(0,255,0,0.3)";
        feedback.style.fontFamily = "'Montserrat', sans-serif";

        feedback.innerHTML = `<h4 style="margin:0">LARGADA AUTORIZADA!</h4><p style="margin:10px 0 0 0">O evento <strong>${nome}</strong> foi cadastrado no grid.</p>`;
        
        document.body.appendChild(feedback);

        setTimeout(() => {
            feedback.remove();
            formCadastro.reset();
        }, 3500);
    });
});