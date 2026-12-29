


export function instructions(name: string): void {
  console.log("Hello" + name + ", welcome to Quality Thought");
  console.log("Class will get started by 9: am");
  techStack()
  console.log("Class will end started by 10: am");
  console.log("------------end of student---------");
}

function techStack() {
  console.log("We will discuss about JavaScript");
  console.log("We will discuss about TypeScript");
  console.log("We will discuss about html basics");
  console.log("We will discuss about PlayWright");
  console.log("We will discuss about API");
  console.log("We will discuss about DB");
  console.log("We will discuss about AI");
}


for (let i = 1; i <= 10; i++) {
  instructions("student" + i);
}


