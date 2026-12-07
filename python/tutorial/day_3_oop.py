# class Employee:
#     def __init__(self,name,skill):
#         self.name = name
#         self.skill = skill
#     def display(self):
#         print("Name: ",self.name," Skill: ",self.skill)

# emp1 = Employee("Rishi","JS")
# emp2 = Employee("Raj","Python")

# # print("Name: ",emp1.name, " Skill: ",emp1.skill)
# # print("Name: ",emp2.name, " Skill: ",emp2.skill)

# emp1.display()
# emp2.display()

class A():
    def method(self):
        print("Inside class A")
        
class B(A):
    def method1(self):
        print("Inside class B")
        
        
b= B()
b.method1()
b.method()









# # class creation

class Employee:

    def __init__(self,name,skill):

        self.name = name

        self.skill = skill

    def display(self):

        print(self.name)

        print(self.skill)

 

 

class Developer(Employee):

     def work(self):

         print('working')

 

d = Developer('rahul','python')

d.display()

d.work()