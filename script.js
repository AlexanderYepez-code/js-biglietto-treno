// Raccolta dati etarformazioni indati calcolabili
const imputKM =  prompt("Quanti Quilometri deve fare?");
const chilomentriPercorso = parseInt(imputKM)
const inputEta = prompt("Che anni hai?");
const etaUtente = parseInt(inputEta)
// console.log (chilomentriPercorso, etaUtente)
// Calcoli dei biglietti
const calcoloBiglietto = chilomentriPercorso * 0.21
const prezzoBiglietto = calcoloBiglietto.toFixed(2)

const calcoloMinorenni = calcoloBiglietto - ((calcoloBiglietto * 20)/100);
const prezzoMinorenni = calcoloMinorenni.toFixed(2)

const calcoloOver = calcoloBiglietto - ((calcoloBiglietto * 40)/100);
const prezzoOver = calcoloOver.toFixed(2)
// Variabile per il risultato
let prezzoFinale = ""
// Condizione
if (etaUtente <= 17){
    prezzoFinale = ` Il prezzo del biglietto è ${ prezzoMinorenni}€`
}
else if (etaUtente >= 65){
    prezzoFinale = ` Il prezzo del biglietto è ${ prezzoOver}€`

}
else {
    prezzoFinale = ` Il prezzo del biglietto è ${ prezzoBiglietto}€`
}
console.log (prezzoFinale);