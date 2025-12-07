// Skapa variabler
const divStyleCheckbox = document.querySelector('#divStyle'); 
// Vi hämtar upp checkboxen med id #divstyle.
//Fördelen är att den är flexibel då man använder ID, klass eller tag men däremot så hämtar den endast första matchningen. 
const textFields = document.getElementsByClassName('textfield'); 
// Hämtar all textfält som har textfiled och i detta fall färg och innehåll.
// Fördelen med det är att det uppdateras automatiskt om DOM ändras men nackdelen med det är att det är ej riktig array.
// dvs man måste konvertera den först 
const applyButton = document.getElementById('applyBtn'); // knapp för ta bort
const targetDiv = document.getElementById('targetDiv'); // vår tomma diven 
// Vi använder querySelector som letar upp det första elementet som matchar Cssen #Divstyle
// Därefter lagras checkboxen i en variabel så vi kan till exempel se om den är ikyrssad eller inte.  


//  Här har skapat funktionen en funktionsdeklaration som används som eventlyssnare för textfältet. 
function handleInputEvent(e) {
    const target = e.target; // element som triggar eventet dvs vilken textfält användaren skriver i
    const inputName = target.name; // med inputName så hämtas det name attributet och då görs det lätt att kunna skilja på vilken fält man skriver

    if(targetDiv) { // här använder vi if sats för säkerhetskontroll.
        if (inputName === 'content') { // om content och om det stämmer så skrivs texten direkt i denna diven. 
            targetDiv.innerText = target.value; //Används för att skriva text i diven
        } else if (inputName === 'color' && divStyleCheckbox.checked) {
            targetDiv.style.backgroundColor = target.value;
        } // ändrar bakgrundsfärgen när checkboxen är kryssad 
    }
    console.log(target); // console log skriver ut HTML element som triggat eventet i webbläsarens konsol.

}

// Här kopplas eventlyssnare till textfälten genom att loopa igenom alla textfält. 
for (let i = 0; i < textFields.length; i++) {
    textFields[i].addEventListener('input', handleInputEvent); //input funktionen triggas här. 
}

// Eventlyssnare till checkboxen när man kryssas på checkboxen i eller ur 
divStyleCheckbox.addEventListener('change', function() {
    if(targetDiv && this.checked) { 
        targetDiv.style.backgroundColor = textFields[0].value; // Sätter bakgrundsfärgen till värdet i färgfältet
    }
});
        



// Eventlyssnare till knappen
applyButton.addEventListener('click', function() {
    if(targetDiv) {
        targetDiv.remove(); // Tar bort hela div-elementet från DOM-trädet
    }

    // Här tömmer textfält bort 
    for (let i = 0; i < textFields.length; i++) {
        textFields[i].value = '';
    }
});
