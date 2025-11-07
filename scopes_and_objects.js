let globalCount = 10;
console.log("Initial globalCount:", globalCount);
console.log("________________________________________________________________________________");

function localScope() {
    let localCount = 5; 
    console.log("localCount:", localCount);
    console.log("globalCount:", globalCount); 
}

localScope();
console.log("________________________________________________________________________________");

function modifyvariables() {
    globalCount += 5; 
    let localCount = 100; 
    console.log("Inside modifyvariables - modified globalCount:", globalCount);
    console.log("Inside modifyvariables - modified localCount:", localCount);
}

modifyvariables();
console.log("After modifyvariables - globalCount:", globalCount); 
console.log("________________________________________________________________________________");

function Student(name, age, subject) {  
    this.name = name;
    this.age = age;
    this.subject = subject;            
    this.displayInformation = function() {
        console.log(`${this.name} age: ${this.age}, Subject: ${this.subject}`);
    }
};

let Student1 = new Student("Yuen Sebastian Talmarkes", 20, "Architecture");
let Student2 = new Student("Yaqoob Samsodien", 20, "Criminology");
let Student3 = new Student("Pheonix Chung", 21, "Business");
let Student4 = new Student("Taaraa Talmarkes", 19, "Property Development");
let Student5 = new Student("Ahkira Abrahams", 20, "Software Development");


let school = {
    schoolName: "Academy",
    principal: {
        name: "Mrs Lailaa Cornelius",
        experience: "10 years"
    },
    schedule: {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        time: "9:00am - 4:00pm"
    },
    students: [Student1, Student2, Student3, Student4, Student5] // <-- fixed
};

console.log("\nAll students in the school:");
school.students.forEach(student => student.displayInformation());

console.log("________________________________________________________________________________");
console.log(school);
console.log("________________________________________________________________________________");

