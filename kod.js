let enlargedImage = document.getElementById("nagykep");

function nagyitKep(melyikKep) {
    enlargedImage.src = melyikKep;
}

function visszaKep() {
    enlargedImage.src = "ures.jpg";
}

function kivalaszt(melyikTermek) {
    let productQuantity;
    while (true) {
        productQuantity = parseInt(prompt("Hány darabot szeretne?"));
        if (!productQuantity > 0) {
            window.alert("Adjon meg egy reális termék mennyiséget!");
        }
        else{
            break;
        }
    }
    let basket = document.getElementById("kosar");
    let newProduct = document.createElement("p");
    newProduct.textContent = `${productQuantity}db ${melyikTermek}`;
    basket.appendChild(newProduct);
}