# Ask for three numbers and print the largest one.

val1 = int(input("Enter number 1"))
val2 = int(input("Enter number 2"))
val3 = int(input("Enter number 3"))

if val1 > val2 and val1 > val3:
    print(f'{val1} is greatest number')
elif val2 > val1 and val2 > val3:
    print(f'{val2} is greatest number')
else:
    print(f'{val3} is greatest number')
    
    