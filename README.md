# Student Result Card Generator

**Course / Program:** Free AI-Powered Bootcamp Sahiwal (Ministry of IT & Telecom • PSEB • Tech Nation Pakistan)  
**Instructor:** Sir Muhammad Waleed Shehbaz  
**Author:** Muhammad Israr  
**GitHub:** [github.com/muhammadisrar44](https://github.com/muhammadisrar44)  
**Portfolio:** [www.muhammadisrar.online](https://www.muhammadisrar.online)  
**Email:** muhammadisrar0328@gmail.com  

---

## Assignment Objective

Build a **Student Result Card Generator** that captures a student's name, roll number, and marks across five subjects (`0–100`), validates inputs, calculates total marks, percentage, and grade, identifies failed subjects, determines final Pass/Fail status, and renders a clean result card with single-page print/PDF and HTML export support.

## Grading & Pass/Fail Rules

### Grade Scale (Based on Percentage)
* **90% and above (90–100):** `A+`
* **80% to 89%:** `A`
* **70% to 79%:** `B`
* **60% to 69%:** `C`
* **50% to 59%:** `D`
* **Below 50%:** `Fail`

### Pass / Fail Conditions
* **Subject Pass Threshold (`40`):** Any subject with marks below `40` is marked as a failed subject, and the overall result is **Fail** regardless of percentage.
* **Overall Percentage Threshold (`50%`):** Even if all subjects are `40` or above, an overall percentage below `50%` results in **Fail**.
* **Pass Requirement:** The student receives **Pass** only when **all subjects are `40` or above** **and** **overall percentage is `50%` or above**.

## Project Structure

```text
python-functions-lists-assessment/
├── result_card_generator.py
├── README.md
└── task1_result_card_ui/
    ├── index.html
    └── script.js