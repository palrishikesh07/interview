try:
    num = int(input("Enter a number: "))
    if num %2 == 0:
        print("Even Number")
    else:
        print("Odd")
except:
    print("Invalid input")
else:
    print("Great value")
finally:
    print("Good bye!")
    
    
# num1 = int(input("Enter a number1: "))

# num2 = int(input("Enter a number2: "))

# c = num1/ num2

# print(c)