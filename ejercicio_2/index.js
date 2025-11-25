function Employee(id, name, salario, active = true) {
    this.id = id;
    this.name = name;
    this.salario = salario;
    this.active = active;
}

Employee.prototype.raise = function (percent) {
    this.salario += (this.salario / 100) * percent;
}
Employee.prototype.deactive = function () {
    this.active = false;
}
Employee.prototype.info = function () {
    console.log(`ID: ${this.id} Name: ${this.name} Salario: ${this.salario}`);
}
pepe = new Employee(1, "awa", 5000)
pepe2 = new Employee(2, "awa2", 9000)
pepe3 = new Employee(3, "awa3", 7000, false)

arra_empleados = [pepe, pepe2, pepe3];
employesActives = arra_empleados.filter((employee) => employee.active);
mediaPrice = arra_empleados.reduce((total, employe) => total += employe.salario, 0) / arra_empleados.length;
salarios = arra_empleados.map((emp) => emp.salario);
empleadoMaxSalary = arra_empleados.find((employee) => employee.salario === Math.max(...salarios));
console.log(employesActives)
console.log(mediaPrice)
console.log(empleadoMaxSalary)
