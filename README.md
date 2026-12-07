# Functions, Strings and Lists Assessment

**Instructor:** Sir Muhammad Waleed Shehbaz  
**Author:** Muhammad Israr  
**GitHub:** [@muhammadisrar44](https://github.com/muhammadisrar44)  
**Email:** muhammadisrar0328@gmail.com  
**Portfolio:** [www.muhammadisrar.online](https://www.muhammadisrar.online)  
**Repository:** [https://github.com/Muhammadisrar44/student-result-card-generator.git](https://github.com/Muhammadisrar44/student-result-card-generator.git)  

---

## Overview

All core requirements of the **Functions, Strings and Lists Assessment** have been completed in two separate Python programs (`result_card_generator.py` and `class_marks_analyzer.py`). In addition to the required command-line programs, extra improvements were built using **HTML, CSS, and JavaScript** so both tools can also be used interactively in the browser with distinct layouts, mobile responsiveness, and anytime tool switching.

---

## Description of Both Programs

### 1. Result Card Generator (`result_card_generator.py`)
* Asks for the student's name, digits-only roll number, and marks (`0–100`) across 5 subjects.
* Uses modular functions (`get_valid_marks(subject)`, `calculate_percentage(total, max_total)`, `get_grade(percentage)`, and `format_name(name)`), each with a clear one-line comment explaining what it does.
* Cleans names using `.strip()` and `.title()`, checks roll numbers with `.isdigit()`, calculates percentage to 2 decimal places, assigns grades (`90+` = `A+`, `80–89` = `A`, `70–79` = `B`, `60–69` = `C`, `50–59` = `D`, below `50` = `Fail`), and marks the student **Fail** if any subject is below `40`.

### 2. Class Analyzer (`class_marks_analyzer.py`)
* Asks for the number of students in the class and validates positive integer input.
* Stores names in one list and marks in another list using `.append()`, while validating every mark (`0–100`) and re-asking on invalid input.
* Calculates class average, highest and lowest marks along with who scored them, pass (`>= 50`) and fail (`< 50`) counts, students above the class average, and marks sorted from highest to lowest using functions with one-line comments.

---

## Extra Improvements Added (HTML, CSS & JavaScript)

* **Clean Entry Screen & Anytime Switcher (`index.html` + Top Navigation Bar):** Added a clean starting screen with **Result Card Generator** and **Class Analyzer** (with short descriptions of what each tool does) plus a top switcher bar so users can switch between the two tools anytime.
* **Distinct, Clean UI/UX for Each Tool (`task1_result_card_ui` & `task2_class_analyzer_ui`):** Built separate white-background interfaces tailored to each task—an official result card view for individual students and a class analytics view for whole-class marks.
* **Interactive JavaScript Logic & Top 3 Students (`script.js`):** Added live input validation, student roster management, sample class loading, full class summary calculations, **Top 3 students** highlight, and print/PDF or HTML export options.
* **Mobile Responsiveness & CSS Polish (`CSS Grid`, `Flexbox`, `@media` queries):** Fixed box-sizing and responsive breakpoints so both screens adapt cleanly to mobile phones, tablets, and desktop screens.

---

## Python Concepts Used

* **Functions & Control Flow:** `def`, parameters, `return`, `while` validation loops, conditional statements, and f-strings.
* **Strings:** `.strip()`, `.title()`, `.isdigit()`, and formatted text output.
* **Lists & Built-in Functions:** List creation, `.append()`, loops, `len()`, `sum()`, `max()`, `min()`, and `sorted()`.

---

## How to Run Both Programs

Run from the project root folder:

```bash
python result_card_generator.py