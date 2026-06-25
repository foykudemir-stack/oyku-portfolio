// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Navbar scroll state + back-to-top =====
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  toTop.classList.toggle('show', y > 500);
});

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Mobile menu toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== Typing effect in hero =====
const typed = document.getElementById('typed');
const phrases = [
  'Software Engineering Student',
  'Web Technologies Enthusiast',
  'Learning Python & Java',
  'Typesetting with LaTeX'
];
let pIndex = 0, cIndex = 0, deleting = false;

function typeLoop() {
  const current = phrases[pIndex];
  if (!deleting) {
    typed.textContent = current.slice(0, ++cIndex);
    if (cIndex === current.length) {
      deleting = true;
      return setTimeout(typeLoop, 1600);
    }
  } else {
    typed.textContent = current.slice(0, --cIndex);
    if (cIndex === 0) {
      deleting = false;
      pIndex = (pIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Animate skill/language bars when in view =====
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.bar').forEach(bar => barObserver.observe(bar));

// ===== Active nav link highlight =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let currentId = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) currentId = sec.id;
  });
  navItems.forEach(a => {
    if (a.classList.contains('nav-cv')) return;
    a.style.color = a.getAttribute('href') === '#' + currentId ? 'var(--text)' : '';
  });
});

// ===== Python projects: code data =====
const projects = {
  calculator: {
    file: 'calculator.py',
    desc: 'A simple calculator that takes two numbers and an operator from the user and computes the result. A classic beginner exercise for the if / elif / else structure.',
    code: `# Simple Calculator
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

print("Result:", result)`
  },
  number_guessing: {
    file: 'number_guessing.py',
    desc: 'A game where you guess the number the computer picked. Demonstrates the while loop and random number generation.',
    code: `# Number Guessing Game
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
        print("Well done! You got it in " + str(tries) + " tries.")`
  },
  prime_check: {
    file: 'prime_check.py',
    desc: 'A program that checks whether the entered number is prime. Shows the for loop, the modulo (%) operator and the use of break.',
    code: `# Prime Number Check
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
        print(number, "is not a prime number.")`
  },
  temperature: {
    file: 'temperature_converter.py',
    desc: 'A tiny program that converts a Celsius temperature to Fahrenheit. Uses a simple math formula and variables.',
    code: `# Temperature Converter
# Converts Celsius degrees to Fahrenheit.

celsius = float(input("Temperature in Celsius: "))

fahrenheit = (celsius * 9 / 5) + 32

print(celsius, "C =", fahrenheit, "F")`
  },
  palindrome: {
    file: 'palindrome.py',
    desc: 'Checks whether a word reads the same backwards. Teaches the string slicing ([::-1]) technique.',
    code: `# Palindrome Check
# Checks whether a word reads the same backwards.
# Example: "level", "radar"

word = input("Enter a word: ")

reversed_word = word[::-1]   # reverses the word

if word == reversed_word:
    print(word, "is a palindrome!")
else:
    print(word, "is not a palindrome.")`
  },
  grade_average: {
    file: 'grade_average.py',
    desc: 'Calculates the average of the entered grades and prints pass/fail. Uses summation inside a loop and a condition.',
    code: `# Grade Average Calculator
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
    print("Unfortunately, you failed.")`
  }
};

// ===== Tiny Python syntax highlighter =====
const PY_KW = ['import','from','as','if','elif','else','for','while','in','range',
  'break','continue','return','def','True','False','None','and','or','not','print','input'];

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function highlightPython(src) {
  return src.split('\n').map(line => {
    // comments
    const hashIndex = line.indexOf('#');
    let codePart = line, comment = '';
    if (hashIndex !== -1) {
      codePart = line.slice(0, hashIndex);
      comment = line.slice(hashIndex);
    }
    let html = escapeHtml(codePart);
    // strings
    html = html.replace(/(&quot;|&#39;|"|')(?:(?!\1).)*\1/g, m => `<span class="tok-str">${m}</span>`);
    // numbers
    html = html.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    // keywords (avoid those already inside a span)
    PY_KW.forEach(kw => {
      const re = new RegExp('\\b' + kw + '\\b(?![^<]*</span>)', 'g');
      html = html.replace(re, `<span class="tok-kw">${kw}</span>`);
    });
    if (comment) html += `<span class="tok-com">${escapeHtml(comment)}</span>`;
    return html;
  }).join('\n');
}

// ===== Tab switching =====
const codeContent = document.getElementById('codeContent');
const codeFilename = document.getElementById('codeFilename');
const codeDesc = document.getElementById('codeDesc');
const copyBtn = document.getElementById('copyBtn');
let currentKey = 'calculator';

function showProject(key) {
  const p = projects[key];
  if (!p) return;
  currentKey = key;
  codeContent.innerHTML = highlightPython(p.code);
  codeFilename.textContent = p.file;
  codeDesc.textContent = p.desc;
}

document.querySelectorAll('.code-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    showProject(tab.dataset.file);
  });
});
showProject('calculator');

// ===== Copy button =====
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(projects[currentKey].code);
    copyBtn.textContent = 'Kopyalandı ✓';
    setTimeout(() => (copyBtn.textContent = 'Kopyala'), 1600);
  } catch (e) {
    copyBtn.textContent = 'Hata';
    setTimeout(() => (copyBtn.textContent = 'Kopyala'), 1600);
  }
});

// ===== CV Modal =====
const cvModal = document.getElementById('cvModal');
const cvFrame = document.getElementById('cvFrame');
const openCv = document.getElementById('openCv');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');
const CV_SRC = 'assets/Oyku_Demir_CV.pdf';

function openModal() {
  cvFrame.src = CV_SRC;
  cvModal.classList.add('open');
  cvModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  cvModal.classList.remove('open');
  cvModal.setAttribute('aria-hidden', 'true');
  cvFrame.src = '';
  document.body.style.overflow = '';
}

openCv.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && cvModal.classList.contains('open')) closeModal();
});

// CV nav link also opens the modal (in addition to scrolling)
document.querySelector('.nav-cv').addEventListener('click', () => {
  setTimeout(openModal, 600);
});
