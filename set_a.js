


 const devices = [
    {
        id: 1, 
        name: "iPhone 14", 
        brand: "Apple", 
        price: 999, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "20"
        }
    },
    {
        id: 2, 
        name: "Galaxy S21", 
        brand: "Samsung", 
        price: 799, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "22 "
        }
    },
    {
        id: 3, 
        name: "Pixel 7", 
        brand: "Google", 
        price: 599, 
        inStock: 'yes', 
        features: {
            storage: "128GB", 
            batteryLife: "24 "
        }
    },
    {
        id: 4, 
        name: "Surface Laptop 4", 
        brand: "Microsoft", 
        price: 1499, 
        inStock: 'yes', 
        features: {
            storage: "512GB", 
            batteryLife: "15 "
        }
    },
    {
        id: 5, 
        name: "MacBook Air", 
        brand: "Apple", 
        price: 999, 
        inStock: 'No', 
        features: {
            storage: "256GB", 
            batteryLife: "18 "
        }
    }
];
// 1.Print all device names.
devices.forEach(device =>(console.log(device.name)));
console.log("-------------------------------");


// 2.Print all device names whose price is greater than $800.
devices.filter(device =>device.price>=800).forEach(device =>console.log(device.name));


console.log("---------------------------------------------");

// 3.Print out-of-stock devices.

devices.filter(device=>device.inStock =="No").forEach(device=>console.log(device.name));

console.log("------------------------------");

// 4.Find the device names with battery life greater than 20 hours.
devices.filter(device=>device.features.batteryLife>20).forEach(device=>console.log(device.name));
console.log("------------------------------------");


// 5.Calculate the total revenue generated when all available devices are sold out.     

devices.filter(device => device.inStock == "yes").reduce((total, device) => console.log(total + device.price, 0));

const employees = [
    { id: 1, name: "John", position: "Manager", salary: 60000, hired: true },
    { id: 2, name: "Sarah", position: "Developer", salary: 50000, hired: true },
    { id: 3, name: "Tom", position: "Designer", salary: 45000, hired: false },
    { id: 4, name: "Anna", position: "Tester", salary: 40000, hired: true },
    { id: 5, name: "Jack", position: "Developer", salary: 55000, hired: false }
];
// Questions
console.log("----------------------------");

// 1.Print all employee positions.
employees.forEach(emp =>(console.log(emp.name,emp.position)));
console.log("-------------------------------");

// 2.Find the name of the employee with the highest salary.

 let highest=employees.reduce((a,b)=>a.salary>b.salary?a:b)
 console.log(highest.name);
 
console.log("-----------------------------------------");

// 3.List all employees who are not hired.
employees.filter(emp=>emp.hired ==false).forEach(emp=>console.log(emp.name));
console.log("-----------------------------------------");

// 4.Write a function to add a new employee to the list.
function newEmployee(id,name,position,salary,hired){
        employees.push({
            id:id,
            name:name,
            position:position,
            salary:salary,
            hired:hired
        })
}
newEmployee(6,"Ram","Developer",35000,true)
console.log(employees);
console.log("---------------------------------------");


// 5.Write a function to remove an employee by their ID.
function removeEmployee(id){

}
console.log("-----------------------------");

// 6.Create a function to update an employee’s salary.

// 7.List all employees with the position "Developer".
employees.filter(emp => emp.position === "Developer").forEach(emp => console.log(emp.name));
console.log("--------------------------------");

// 8.Calculate the total salary of all hired employees.
employees.filter(emp => emp.hired == true).reduce((total, emp) => console.log(total + emp.salary, 0));
// Find the sum of first N natural numbers using recursion



























let totalSalary = employees.filter(emp => emp.hired === true).reduce((total, emp) => total + emp.salary, 0);
console.log(totalSalary);