// Ciao ragazzi,
// esercizio di oggi: calcolo del prezzo del biglietto del treno
// cartella/repo js-biglietto-treno

// Il programma dovrà chiedere all'utente il numero di chilometri che vuole percorrere e l'età del passeggero (attraverso il prompt).
// Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:
// il prezzo del biglietto è definito in base ai km (0.21 € al km) 
// va applicato uno sconto del 20% per i minorenni
// va applicato uno sconto del 40% per gli over 65.
// L'output del prezzo finale va stampato in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). 
// Questo richiederà un minimo di ricerca.

// Prima di scrivere il codice impostate il ragionamento nei commenti!

// Bonus:
// Applicare dei controlli sull'input dell'utente





// Raccolta dati e trasformazioni in dati calcolabili
const imputKM =  prompt("Quanti Quilometri deve fare?");
const chilomentriPercorso = parseInt(imputKM);
const inputEta = prompt("Che anni hai?");
const etaUtente = parseInt(inputEta);
// console.log (chilomentriPercorso, etaUtente)
// Controllo delgi imput(BONUS)
if (!isNaN(chilomentriPercorso) && chilomentriPercorso > 0){
    
    alert ("Hai inserito i Km: " + chilomentriPercorso);
 
}else {
    alert("Input non valido. Inserisci un numero intero positivo.");
}

if (!isNaN(etaUtente) && etaUtente > 0){
    alert ("Hai inserito la età: " + etaUtente);
    
}else {
    alert("Input non valido. Inserisci un numero intero positivo.");
}
// Calcoli dei biglietti e anche i biglietti gia scontati
const calcoloBiglietto = chilomentriPercorso * 0.21; // decimal

// Variabile per il risultato
let prezzoFinale = ""



// Condizione
if (etaUtente <= 17){
    // Calcolo biglietti minorenni
    const sconto = 20 //sconto 20%
    const calcoloMinorenni = (calcoloBiglietto * 100) / sconto;
    prezzoFinale = ` Il prezzo del biglietto è ${calcoloMinorenni.toFixed(2)}€`;
}
else if (etaUtente >= 65){
    // Calcolo over 65
    const sconto = 40 //sconto del 40%
    const calcoloOver = (calcoloBiglietto * 100) / sconto;
    prezzoFinale = ` Il prezzo del biglietto è ${calcoloOver.toFixed(2)}€`;
}
else {
    // calcolo biglietto normali
    const prezzoBiglietto = calcoloBiglietto.toFixed(2); // string
    prezzoFinale = ` Il prezzo del biglietto è ${prezzoBiglietto}€`;
}
// OUTPUT
console.log (prezzoFinale);
