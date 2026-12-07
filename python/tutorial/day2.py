
# for i in range(1,5):
#     print(i)
    
    
# num=18
# for i in range(1,11):
#     print(num,' * ',i,' = ',i*num)

# while True:
#     num = int(input("Enter a number "))
#     for i in range(1,11):
#         print(num,' * ',i,' = ',i*num)


# for i in range(1,15):
#     if i == 3:
#         continue
#     #some code for later
#     pass
#     #some code for later
#     if i == 13:
#         break
#     print(i)


# l = [3,99,44,21,9,'abc']
# print(l)
# print(type(l))
# l.append('13')
# print(l)

# print("Tuple")

# t = (99,83,21,2,'abc')
# print(t)
# print(type(t))

# print("Set....")
# s = {99,2,2,3,4,5,5,6,4,4,'python','JS'}
# print(s)
# print(type(s))
# s.add(1)
# print(s)
# s.remove(4)
# print(s)


# print("Dict....")

# d={
#     'name':"Raj",
#     'age':25,
#     'skill':'JS'
# }
# print(d)
# print(type(d))

# print(d.get('name'))
# print(d.get('age'))
# d.update({'skill':'Python'})
# print(d)


a='I am student'
print(a.upper())
print(a.lower())
print(a.title())
print(a.capitalize())

def my_function():
    print("Hello world")

my_function()

def add(a,b):
    return a+b

print(add(10,20))



def area_rect(l,b):
    return l*b
print("Are of Reactangle")
print(area_rect(10,20))

user_dict = {"name":"Rishi","profile":"Sr. Software Developer","learning":"Python"}
print(user_dict)