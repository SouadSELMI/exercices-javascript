// 4. Affichez le prix final avec 2 décimales et le message éventuel.

let codeSaisi="nova10";
codeSaisi = codeSaisi.toUpperCase().trim();
let montant = 50;
let clientFidele =true;

switch(codeSaisi){

    case"NOVA20":
    if (clientFidele===true){
        console.log("−20 % réservé aux clients");
        console.log(`Le prix final : ${(montant*0.8).toFixed(2)}$`);
    }else {
        console.log("Réservé aux clients fidèles");
        console.log(`Le prix final : ${montant.toFixed(2)}$`);
    }
        break;


     case"NOVA10":
    if (montant>=30){
        console.log("−10 %");
        console.log(`Le prix final : ${(montant*0.9).toFixed(2)}$`);
    }else {
        console.log("Minimum 30 €");
        console.log(`Le prix final : ${montant.toFixed(2)}$`);
    }
        break;
    case null :
    break;

    default:
        console.log("Code invalide");
        console.log(`Le prix final : ${montant.toFixed(2)}$`);
        break;
    }