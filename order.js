const createOrder = function(item, quantity = 1, status = "Pending"){
    return 'order: ' + ' ' + quantity + ' ' + item  + ' ' + 'status:'+ ' ' + status;
}

console.log(createOrder("Book", 3, "Shipped"));
console.log(createOrder("Mouse", 55)); 
console.log(createOrder("Monitor"));