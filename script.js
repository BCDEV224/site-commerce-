function order(productName){
    const phone = "224600000000"; // Remplace par le numéro du client
    const message = `Bonjour, je veux commander : ${productName}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}