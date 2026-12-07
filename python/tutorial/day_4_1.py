# num = [1,2,3,4,5]

# #[expression for item in iterable if cond ]

# # squ = [numValue**2 for numValue in num if numValue % 2 == 0]
# squ = [numValue**2 if numValue % 2 == 0 else numValue**3 for numValue in num ]
# print(squ)

# Generator

def squ_gen():
    for num in range(1,6):
        yield num**2


for value in squ_gen():
    print(value)
    
def squ_gen_return():
    l=[]
    for num in range(1,6):
        l.append(num**2)
    return l
for value in squ_gen_return():
    print(value)