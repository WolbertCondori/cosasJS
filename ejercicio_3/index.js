let delay = Math.floor(Math.random() * 1200) + 800;

function checkProductAvailability(productId){
    let consulta = new Promise((resolve, reject) => setTimeout(() => {
        if (productId % 2 === 0) resolve("Product AVAILABLE in warehouse");
        else reject("Product OUT OF STOCK");
    }, delay));
    return {consulta};
}
nuevo = checkProductAvailability(Math.round(Math.random()*2))
nuevo.consulta.then((value)=>{
    console.log(value)
}).catch((error)=>{
    console.log(error);
})