class Student:
    def __init__(self, name, age, marks):
        self.name = name
        self.age = age
        self.marks = marks
        
    def displayStudentInfo(self):
        print("Name: ",self.name)
        print("Age: ",self.age)
        print("Mark: ",self.marks)
        
s1 = Student("Rishi",30,40)
s1.displayStudentInfo()



class Employee:
    def __init__(self,name,emp_id,salary):
        self.name = name
        self.emp_id = emp_id
        self.salary = salary
    def displayEmployee(self):
        print("Employee Name:", self.name)
        print("Employee ID:", self.emp_id)
        print("Employee Salary:", self.salary)

emp = Employee("Raj", 101, 50000)
emp.displayEmployee()