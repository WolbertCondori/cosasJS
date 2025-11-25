let products = [
    { id: 1, name: "Mouse", stock: 10, price: 15 },
    { id: 2, name: "Keyboard", stock: 0, price: 25 },
    { id: 3, name: "Monitor", stock: 5, price: 120 }
];
for (const product of products) {
    console.log(`Producot: ${product.name} cantidad: ${product.stock}`);
}
productos_Filter = products.filter((productos)=>productos.stock > 0);
media_price = Math.round(products.reduce((acc, producto) => acc += producto.price,0)/products.length);
stockOut = products.some((productos)=>productos.stock <= 0);
productosNames = products.map(producto => producto.name);
productos_space_for_coma = productosNames.join(",")
console.log(productos_Filter)
console.log(media_price)
console.log(stockOut)
console.log(productos_space_for_coma)
