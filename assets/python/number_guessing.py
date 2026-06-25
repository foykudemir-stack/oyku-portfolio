# Number Guessing Game
# The computer picks a number between 1 and 20, the user tries to guess it.

import random

secret = random.randint(1, 20)
guess = 0
tries = 0

print("I picked a number between 1 and 20. Try to guess it!")

while guess != secret:
    guess = int(input("Your guess: "))
    tries = tries + 1

    if guess < secret:
        print("Try a higher number.")
    elif guess > secret:
        print("Try a lower number.")
    else:
        print("Well done! You got it in " + str(tries) + " tries.")
