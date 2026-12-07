
def swap_num(func):
    def inner(a,b):
        if b>a:
            a,b=b,a
        func(a,b)
    return inner

@swap_num
def div(a,b):
    print(a/b)
    
    
div(10,20)