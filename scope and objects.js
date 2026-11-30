// TODO: Create a global variable called globalCount
let globalCount = 0;
// TODO: Create a function that demonstrates local scope 
function demonstrateLocalScope() {
	let localCount = 10;
	localCount++;
	console.log("inside demostrate Local count:", localCount);
    console.log("inside demonstrate globalcount:", globalCount)
}

// TODO: Create a function that tries to modify both variables 

function tryModifyBothVariables() {
	globalCount+= 5;
	console.log("inside modify variables:", globalCount);

	try {
		localCount++;
	} catch (error) {
		console.log("Modify.");
	}
}

// TODO: Create a Student constructor function
function Student(name, age, course) {
	this.name = name;
	this.age = age;
	this.course = course;

	this.introduce = function() {
		console.log(`Hi, I'm ${this.name}. and I'm ${this.age}doing ${this.course}`);
	};
}
//TODO: Create several student instances
const student1 = new Student("Alex", 20, "Entry Level Developer");
const student2 = new Student("Jordan", 22, "Software Developer");
const student3 = new Student("Taylor", 19, "Engineering");

// TODO: Create an object literal with nested properties
const object= {
	course: "JavaScript",
	location: {
		building: "Main Hall",
		room: 101,
	},
	students: [student1, student2, student3],
};

demonstrateLocalScope();
tryModifyBothVariables();