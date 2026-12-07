# Functions, Strings and Lists Assessment

**Instructor:** Sir Muhammad Waleed Shehbaz  
**Author:** Muhammad Israr  
**GitHub Username:** `muhammadisrar44`  
**Email:** `muhammadisrar0328@gmail.com`  
**Portfolio:** [https://www.muhammadisrar.online](https://www.muhammadisrar.online)  
**Repository:** [https://github.com/Muhammadisrar44/student-result-card-generator.git](https://github.com/Muhammadisrar44/student-result-card-generator.git)  
**Live Link (Vercel):** [https://student-result-card-generator.vercel.app/task1_result_card_ui/index.html](https://student-result-card-generator.vercel.app/task1_result_card_ui/index.html)  

---

## Overview

All core requirements of the **Functions, Strings and Lists Assessment** have been completed in two separate Python programs (`result_card_generator.py` and `class_marks_analyzer.py`). Alongside the required command-line programs, I also built extra improvements using **HTML, CSS, and JavaScript** on my own to provide clean, distinct web interfaces, mobile responsiveness, and anytime tool switching.

---

## Description of Both Programs

### 1. Result Card Generator (`result_card_generator.py`)
* Prompts for the student's name, digits-only roll number, and marks (`0–100`) across 5 subjects.
* Uses modular functions with clear names and one-line descriptions explaining what each function does.
* Cleans student names using `.strip()` and `.title()`, checks roll numbers with `.isdigit()`, calculates percentage (to 2 decimal places) and grades (`90+` = `A+`, `80–89` = `A`, `70–79` = `B`, `60–69` = `C`, `50–59` = `D`, below `50` = `Fail`), and marks the student **Fail** if any subject is below `40`.
* Formats and prints a complete result card and supports saving a clean HTML result card.

### 2. Class Analyzer (`class_marks_analyzer.py`)
* Asks for the number of students in the class and validates positive integer input.
* Stores student names in one list and marks in another list using `.append()`, while validating every mark (`0–100`) and re-asking on invalid input.
* Calculates class average, highest and lowest marks along with who scored them, count of passed (`>= 50`) and failed (`< 50`) students, students scoring above the class average, and marks sorted from highest to lowest.

---

## Extra Improvements Built with HTML, CSS & JavaScript

* **Clean Entry Screen & Anytime Switcher (`index.html` + Top Navigation Bar):** Created a clean starting screen with **Result Card Generator** and **Class Analyzer** (with short descriptions of what each tool does), plus a top switcher bar so users can switch between them anytime.
* **Separate White-Background UI/UX for Each Tool (`task1_result_card_ui` & `task2_class_analyzer_ui`):** Built distinct layouts tailored to each tool—an official result card view for individual students and a class analytics view for whole-class marks.
* **Interactive JavaScript Features (`script.js`):** Added form and mark validation, live student list management, sample class loading, complete class summary calculations, **Top 3 students** highlight, and print/PDF or HTML export options.
* **Mobile Responsiveness & CSS Fixes:** Fixed box-sizing and added responsive grid/flex layouts so both screens adapt cleanly to mobile phones, tablets, and desktop screens.

---

## Python Concepts Used

* **Functions & Control Flow:** `def`, parameters, `return`, `while` validation loops, conditional statements (`if`/`elif`/`else`), and f-strings.
* **Strings:** `.strip()`, `.title()`, `.isdigit()`, and formatted text output.
* **Lists & Built-in Operations:** List creation, `.append()`, loops, `len()`, `sum()`, `max()`, `min()`, and `sorted()`.

---

## How to Run Both Programs

Run from the project root folder:

```bash
python result_card_generator.py