export function validerNom(name) {
    const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    return nameRegex.test(name);
}

export function validerQuantite(quantity) {
    const quantityRegex = /^\d+$/;
    return quantityRegex.test(quantity);
}

export function validerPrix(price) {
    const priceRegex = /^(0|[1-9]\d*)(\.\d{1,2})?$/;
    return priceRegex.test(price);
}