# Write a program to add, subtract, multiply and divide two numbers.

input1 = int(input("Enter first number"))
input2 = int(input("Enter second number"))

matchOperator= int(input("Enter number for 1:add, 2:sub, 3: mult, 4:divide"))

if matchOperator == 1:
    sum = input1 + input2;
    print(f'Sum : {sum}')
elif matchOperator == 2:
    subtract = input1 - input2
    print(f'Subtract : {subtract}')
elif matchOperator == 3:
    mult = input1 * input2;
    print(f'Mult ${mult}')
elif matchOperator == 4:
    divide = input1/input2
    print(f'Divided: {divide}')