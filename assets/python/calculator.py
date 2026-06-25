# Simple Calculator
# Takes two numbers and an operator from the user, then prints the result.

print("=== Simple Calculator ===")

num1 = float(input("Enter the first number: "))
op = input("Choose an operator (+, -, *, /): ")
num2 = float(input("Enter the second number: "))

if op == "+":
    result = num1 + num2
elif op == "-":
    result = num1 - num2
elif op == "*":
    result = num1 * num2
elif op == "/":
    if num2 != 0:
        result = num1 / num2
    else:
        result = "Cannot divide by zero!"
else:
    result = "Invalid operator!"

print("Result:", result)
