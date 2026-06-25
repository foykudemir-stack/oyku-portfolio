# Palindrome Check
# Checks whether a word reads the same backwards.
# Example: "level", "radar"

word = input("Enter a word: ")

reversed_word = word[::-1]   # reverses the word

if word == reversed_word:
    print(word, "is a palindrome!")
else:
    print(word, "is not a palindrome.")
