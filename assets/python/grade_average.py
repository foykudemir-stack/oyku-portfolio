# Grade Average Calculator
# Asks how many grades to enter, then prints the average and the result.

count = int(input("How many grades will you enter? "))
total = 0

for i in range(count):
    grade = float(input(str(i + 1) + ". grade: "))
    total = total + grade

average = total / count
print("Your average:", average)

if average >= 50:
    print("Congratulations, you passed!")
else:
    print("Unfortunately, you failed.")
