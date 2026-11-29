//Ex15 Lire des prix au format français 
const prix1 = "1 249,90 €";
console.log(Number(prix1.replace(" ","").replace(",",".").replace(" ","").replace("€","")).toFixed(2));
const prix1Nettoye =Number(prix1.replace(" ","").replace(",",".").replace(" ","").replace("€",""));
console.log(Number.isNaN(prix1Nettoye));
const prix2 ="19,99 €";
const prix3 ="0,50 €";
console.log(Number(prix2.replace(",",".").replace(" ","").replace("€","")).toFixed(2));
console.log(Number(prix3.replace(",",".").replace(" ","").replace("€","")).toFixed(2));
const prix1Nettoye2 = Number(prix2.replace(",",".").replace(" ","").replace("€",""));
const prix1Nettoye3 = Number(prix3.replace(",",".").replace(" ","").replace("€",""));
const total = prix1Nettoye2 + prix1Nettoye3;
console.log(total.toFixed(2));