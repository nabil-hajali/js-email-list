

const emailList = document.getElementById("emailList");
    const generateBtn = document.getElementById("generateBtn");

    function generateEmails() {
      emailList.innerHTML = ""; 

      for (let i = 0; i < 10; i++) {
        fetch("https://flynn.boolean.careers/exercises/api/random/mail")
          .then(response => response.json())
          .then(data => {
            const lista = document.createElement("lista");
            lista.className = "list-group-item";
            lista.textContent = data.response;
            emailList.appendChild(lista);
          })
          .catch(error => console.error("Errore:", error));
      }
    }

    
    generateEmails();

    generateBtn.addEventListener("click", generateEmails);