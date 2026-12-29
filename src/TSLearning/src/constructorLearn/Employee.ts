



class Employee {
    empName: string = ""
    empId: number = 0
    empSalary: number = 0
    empAddress: string = ""
    empContact: number = 0
    empEmail: string = ""
    empDesignation: string = ""
    empDepartment: string = ""
    empIsactive: boolean = false
    empAttendance: number = 0
    static empTrainingInstitute: string = "QT"
    static companyName: string = "Infosys"

    constructor(empName: string, empId: number, empSalary: number, empAddress: string, empContact: number, empEmail: string, empDesignation: string, empDepartment: string, empIsactive: boolean, empAttendance: number) {
        this.empName = empName
        this.empId = empId
        this.empSalary = empSalary
        this.empAddress = empAddress
        this.empContact = empContact
        this.empEmail = empEmail
        this.empDesignation = empDesignation
        this.empDepartment = empDepartment
        this.empIsactive = empIsactive
        this.empAttendance = empAttendance
    }

    

    displayEmployeeDetails():void {
        console.log("Employee Name: " + this.empName);
        console.log("Employee ID: " + this.empId);
        console.log("Employee Salary: " + this.empSalary);
        console.log("Employee Address: " + this.empAddress);
        console.log("Employee Contact: " + this.empContact);
        console.log("Employee Email: " + this.empEmail);
        console.log("Employee Designation: " + this.empDesignation);
        console.log("Employee Department: " + this.empDepartment);
        console.log("Employee Is Active: " + this.empIsactive);
        console.log("Employee Attendance: " + this.empAttendance);
        console.log("Employee Training Institute: " + Employee.empTrainingInstitute);
        console.log("Company Name: " + Employee.companyName);
        console.log("---------------------------------------------------")
       
    }

    showAttendance(): void {
        console.log("Employee Name: " + this.empName);
        console.log("Employee ID: " + this.empId);
        console.log("Employee Attendance: " + this.empAttendance);
    }

}

let empObj: Employee = new Employee("John Doe", 101, 50000, "123 Main St", 1234567890, "john.doe@infosys.com", "Software Engineer", "IT", true, 80);
empObj.displayEmployeeDetails();
empObj.showAttendance();


let empObj1: Employee = new Employee("Jane Smith", 102, 60000, "456 Elm St", 9876543210, "jane@infosys.com", "Senior Software Engineer", "IT", true, 90);
empObj1.displayEmployeeDetails();

let empObj2: Employee = new Employee("Alice Johnson", 103, 70000, "789 Oak St", 1122334455, "alice@infosys.com", "Team Lead", "IT", true, 95);
empObj2.displayEmployeeDetails();
