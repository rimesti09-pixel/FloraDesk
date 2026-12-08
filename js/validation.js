export function validerNom(name) {
    const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,40}$/;
    return nameRegex.test(name.trim());
}

export function validerQuantite(quantity) {
    const quantityRegex = /^\d+$/;
    return quantityRegex.test(quantity.trim());
}

export function validerPrix(price) {
    const priceRegex = /^\d+([.,]\d{1,2})?$/;
    return priceRegex.test(price.trim())&&
    Number(price.trim().replace(",", ".")) > 0;

}



export function validerImage(image) {
    const imageRegex = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;
    if (image.trim() === "") {
        return true;
    }

    return imageRegex.test(image.trim());
}
