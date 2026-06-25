# Prime Number Check
# Finds out whether the entered number is prime.

number = int(input("Enter a number: "))

if number < 2:
    print(number, "is not a prime number.")
else:
    is_prime = True
    for divisor in range(2, number):
        if number % divisor == 0:
            is_prime = False
            break

    if is_prime:
        print(number, "is a prime number.")
    else:
        print(number, "is not a prime number.")
