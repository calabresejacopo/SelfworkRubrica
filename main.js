// 1. Creare l'oggetto rubrica
// 2. C atturare la colonna dove andremo a creare tante card quanti sono i nostri contatti
// 3. Creare un metodo che mi mostri tutti i contatti
// 4. Il metodo funziona ma crea delle duplicazioni. Devo risolvere il prboblema e far si che non si duplichi
// 5. Abbiamo risolto ma vogliamo che il bottone mostra rubrica al secondo click nasconda la rubrica

// Aggiunta contatto
// 1.Creare un metodo per aggiungere contatti. Questo metodo avrà busogno di un nuovo nome e un nuovo numero
// 2. Agendo sulla lista contatti pusheremo il nuovo contatto

// Rimozione contatti
// 1. Creare un metodo che cancelli un contatto. Sappiamo gia che questo metodo utilizzerà il .splice()
// Rimozione contatto con le icone
// 1. Utilizzare l'indice delle icone per effettuare lo splice
// 2. Catturare tutte le icone


// Wrapper dei contatti
let contactswrapper = document.querySelector('#contactswrapper');

// Bottoni
let showcontactsbtn = document.querySelector('#showcontactsbtn');
let addcontactbtn = document.querySelector('#addcontactbtn')
let removecontactbtn = document.querySelector('#removecontactbtn')
let editcontactbtn = document.querySelector('#editcontactbtn')

// Inputs
let nameinput = document.querySelector('#nameinput');
let numberinput = document.querySelector('#numberinput');



// Variabile d'appoggio
let check = false;

const rubrica = {
    
    lista_contatti: [
        {contact_name: 'Manu', phone_number: 33333333},
        {contact_name: 'Daniel', phone_number: 33344444},
        {contact_name: 'Mamma', phone_number: 33355555}
    ],

    showcontacts : function(){

        contactswrapper.innerHTML = '';
        this.lista_contatti.forEach((contatto)=>{
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
                <p class="lead">${contatto.contact_name}</p>
                <p>${contatto.phone_number}</p>
                <i class="fa-solid fa-trash-can icon"></i>
                `;
            contactswrapper.appendChild(div)

        });

        // Icone
        let icons = document.querySelectorAll('.icon')
        
        icons.forEach((icona, i)=>{
            icona.addEventListener('click',()=>{
                this.lista_contatti.splice(i, 1);
                this.showcontacts();
            })
        })
    },

    addcontact : function(newname, newnumber){
       if(newname && newnumber){
         this.lista_contatti.push({contact_name: newname, phone_number: newnumber});
         this.showcontacts();
         if(check == false){
        
        check = true;
        showcontactsbtn.innerHTML = 'Nascondi Contatti'
        }

       }else{
            alert('Devi inserire sia nome che numero')
       }
    },

    removecontact : function(removedname){
        let names = this.lista_contatti.map((contatto)=> contatto.contact_name);
        let index = names.indexOf(removedname);
        if(index >= 0){
             this.lista_contatti.splice(index, 1);
            this.showcontacts();
            if(check == false){
        
        check = true;
        showcontactsbtn.innerHTML = 'Nascondi Contatti'
        }
        }
    },
    
    editcontact : function(nome, numero){
         this.lista_contatti.forEach(contatto =>{
            if(contatto.contact_name == nome){
                    contatto.phone_number = numero
            }
        })
    }


};


showcontactsbtn.addEventListener('click', ()=>{
    if(check == false){
        rubrica.showcontacts();
        check = true;
        showcontactsbtn.innerHTML = 'Nascondi Contatti'
    }else {
        contactswrapper.innerHTML = '';
        check = false;
        showcontactsbtn.innerHTML = 'Mostra Contatti'
    }
});

addcontactbtn.addEventListener ('click', ()=>{
    rubrica.addcontact( nameinput.value, numberinput.value);
    nameinput.value = ''; 
    numberinput.value = '';
     
});

removecontactbtn.addEventListener ('click', ()=>{
    rubrica.removecontact(nameinput.value);
});

editcontactbtn.addEventListener ('click', ()=>{
    
    rubrica.editcontact(nameinput.value, numberinput.value)
    nameinput.value = ''
    numberinput.value = '';
    
})

