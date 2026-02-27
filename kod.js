let enlargedImage = document.getElementById("nagykep");

function nagyitKep(melyikKep) {
    enlargedImage.src = melyikKep;
}

function visszaKep() {
    enlargedImage.src = "ures.jpg";
}

function UpdateProductPriceAndSumPrice(productQuantity, productID){
    const ProductPrices = {
        Ram: 17000,
        Monitor: 35000,
        HDD: 38000,
        SSD: 42000,
        tap: 17000
    }
    //console.log(productQuantity + " " + productID) 
    let sumPriceSpan = document.getElementById("sumPrice");
    let productQuantityText = document.getElementById(`textProductQuantity-${productID}`); 
    let productsPrice = productQuantity * ProductPrices[productID.substring(8)];
    productQuantityText.textContent = productsPrice; 
    console.log(productID.substring(8));
    sumPriceSpan.textContent = productsPrice + parseFloat(sumPriceSpan.textContent);
}