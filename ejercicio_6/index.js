class OrderSystem{
    constructor(){
        this.orders = []
    }
    addOrder(customer, tota){
        this.orders.push({ id:this.orders.length+1, customer: customer, total: tota, delivered: false })
    }
    markDelivered(id){
        this.orders[id-1].delivered = true
    }
    pendingOrders(){
        console.log(this.orders.filter((order) => !order.delivered))
    }
    totalRevenue(){
        console.log(this.orders.reduce((total, order) => total + order.total, 0))
    }
    anyBigOrder(limit){
        console.log(this.orders.some((order) => order.total > limit))
    }
    simulateDelivery(id){
        return new Promise((resolve, reject) => setTimeout(() => {
            if (this.orders.some((order) => order.id === id)) resolve("Order delivered")
            else reject("Order not found")

        }, 2000))
    }
}

let system = new OrderSystem();
system.addOrder("Nora", 90);
system.markDelivered(1);
system.pendingOrders();
system.totalRevenue();
system.anyBigOrder(100);
system.simulateDelivery(1).then(msg => console.log(msg))
    .catch(err => console.log(err))
    .finally(() => console.log("Delivery simulation finished"));
console.log(system.orders)