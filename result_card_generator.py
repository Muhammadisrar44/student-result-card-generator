import html
import math
from pathlib import Path


def sanitize_text(value):
    """Strip outer whitespace and block control characters from input."""
    if not isinstance(value, str):
        return ""
    cleaned = value.strip()
    # Reject ASCII control characters to keep terminal and HTML output safe
    if any(ord(ch) < 32 or ord(ch) == 127 for ch in cleaned):
        return ""
    return cleaned


def format_name(name):
    """Clean extra spaces and format student name in title case."""
    cleaned = sanitize_text(name)
    if not cleaned:
        return ""
    normalized = " ".join(cleaned.split())
    return normalized.title()


def get_valid_roll_number():
    """Prompt until a non-empty digit-only roll number is entered."""
    while True:
        raw_roll = input("Enter Roll Number (digits only): ")
        cleaned_roll = sanitize_text(raw_roll)
        if cleaned_roll.isdigit():
            return cleaned_roll
        print("Invalid roll number. Please enter digits only (0-9).")


def get_valid_marks(subject):
    """Prompt until a valid numeric mark between 0 and 100 is entered."""
    while True:
        raw_mark = input(f"Enter marks for {subject} (0-100): ")
        cleaned_mark = sanitize_text(raw_mark)
        try:
            score = float(cleaned_mark)
        except ValueError:
            print(f"Invalid input for {subject}. Please enter a number from 0 to 100.")
            continue

        if not math.isfinite(score) or score < 0 or score > 100:
            print(f"Out of range for {subject}. Marks must be between 0 and 100.")
            continue

        return int(score) if score.is_integer() else round(score, 2)


def calculate_percentage(total, max_total):
    """Calculate percentage from obtained total and maximum total marks."""
    if max_total <= 0:
        raise ValueError("Maximum total marks must be greater than zero.")
    return (total / max_total) * 100.0


def get_grade(percentage):
    """Return grade based on overall percentage scale."""
    if percentage >= 90:
        return "A+"
    elif percentage >= 80:
        return "A"
    elif percentage >= 70:
        return "B"
    elif percentage >= 60:
        return "C"
    elif percentage >= 50:
        return "D"
    else:
        return "Fail"


def get_failed_subjects(subjects_data, pass_mark=40):
    """Return a list of subject names where marks are below the passing threshold."""
    return [subject for subject, score in subjects_data.items() if score < pass_mark]


def determine_status(marks_list, percentage):
    """Return Fail if any subject is below 40 or percentage is below 50, else Pass."""
    if any(mark < 40 for mark in marks_list) or percentage < 50:
        return "Fail"
    return "Pass"


def build_result_card_text(
    student_name,
    roll_number,
    subjects_data,
    total_marks,
    max_marks,
    percentage,
    grade,
    status,
    failed_subjects,
):
    """Build a neat formatted text result card showing percentage and failed subjects."""
    border = "=" * 66
    divider = "-" * 66
    lines = [
        f"\n{border}",
        "      FREE AI-POWERED BOOTCAMP SAHIWAL - RESULT CARD",
        "     Ministry of IT & Telecom | PSEB | Tech Nation Pakistan",
        border,
        f"Student Name : {student_name}",
        f"Roll Number  : {roll_number}",
        divider,
        f"{'Subject':<32} {'Marks':>12} {'Paper Status':>18}",
        divider,
    ]

    for subject, score in subjects_data.items():
        paper_status = "FAIL (<40)" if score < 40 else "Pass"
        lines.append(f"{subject:<32} {score:>8} / 100 {paper_status:>18}")

    lines.extend([
        divider,
        f"Total Marks  : {total_marks} / {max_marks}",
        f"Percentage   : {percentage:.2f}%",
        f"Grade        : {grade}",
        f"Final Status : {status}",
    ])

    if failed_subjects:
        lines.append(f"Failed Paper : {', '.join(failed_subjects)}")
        if percentage >= 50:
            lines.append("Remark       : Good overall percentage, but failed subject(s) require clearance.")
    else:
        lines.append("Failed Paper : None (All subjects passed)")

    lines.extend([
        divider,
        "Portfolio: https://www.muhammadisrar.online",
        "Email    : muhammadisrar0328@gmail.com",
        f"{border}\n",
    ])
    return "\n".join(lines)


def export_html_card(
    student_name,
    roll_number,
    subjects_data,
    total_marks,
    max_marks,
    percentage,
    grade,
    status,
    failed_subjects,
):
    """Save a clean downloadable/printable HTML result card file."""
    safe_name = html.escape(student_name)
    safe_roll = html.escape(roll_number)
    safe_grade = html.escape(grade)
    safe_status = html.escape(status)
    badge_color = "#15803d" if status == "Pass" else "#b91c1c"
    badge_bg = "#dcfce7" if status == "Pass" else "#fee2e2"

    rows_html = []
    for subj, score in subjects_data.items():
        low_mark = score < 40
        row_style = ' style="color:#b91c1c;font-weight:700;background:#fef2f2;"' if low_mark else ""
        p_status = "Fail (<40)" if low_mark else "Pass"
        rows_html.append(
            f"<tr{row_style}><td>{html.escape(subj)}</td>"
            f"<td style='text-align:right;'>{score} / 100</td>"
            f"<td style='text-align:right;'>{p_status}</td></tr>"
        )

    if failed_subjects:
        failed_text = html.escape(", ".join(failed_subjects))
        remark_text = (
            "Overall percentage is strong, but final status is Fail due to subject(s) below 40."
            if percentage >= 50
            else "Overall percentage and subject score(s) are below passing criteria."
        )
        fail_notice = (
            f'<div style="margin-top:14px;padding:12px;border-radius:8px;background:#fef2f2;'
            f'border:1px solid #fecaca;color:#991b1b;font-size:13px;">'
            f"<strong>Failed Subject(s):</strong> {failed_text}<br/>"
            f"<span>{html.escape(remark_text)}</span></div>"
        )
    else:
        fail_notice = (
            '<div style="margin-top:14px;padding:12px;border-radius:8px;background:#f0fdf4;'
            'border:1px solid #bbf7d0;color:#166534;font-size:13px;">'
            "<strong>Failed Subject(s):</strong> None — Passed all subjects.</div>"
        )

    base_dir = Path(__file__).resolve().parent
    output_dir = base_dir / "exported_cards"
    output_dir.mkdir(exist_ok=True)
    file_path = output_dir / f"result_card_{roll_number}.html"

    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Result Card - {safe_name}</title>
<style>
  body {{ font-family: Arial, sans-serif; background: #ffffff; color: #111827; margin: 0; padding: 32px; }}
  .card {{ max-width: 700px; margin: 0 auto; border: 1px solid #d1d5db; border-radius: 12px; padding: 28px; }}
  .top {{ display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #4c1d95; padding-bottom: 14px; }}
  .org {{ font-size: 11px; color: #4c1d95; font-weight: 700; letter-spacing: 0.5px; }}
  h1 {{ margin: 4px 0 0; font-size: 22px; color: #111827; }}
  .status {{ padding: 6px 14px; border-radius: 999px; font-weight: 700; background: {badge_bg}; color: {badge_color}; }}
  .meta {{ display: flex; justify-content: space-between; margin: 18px 0; font-size: 15px; }}
  table {{ width: 100%; border-collapse: collapse; margin-top: 10px; }}
  th, td {{ padding: 10px 8px; border-bottom: 1px solid #e5e7eb; text-align: left; }}
  th {{ background: #f9fafb; font-size: 13px; color: #374151; }}
  .summary {{ margin-top: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }}
  .box {{ border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; text-align: center; background: #fafafa; }}
  .box span {{ display: block; font-size: 12px; color: #6b7280; }}
  .box strong {{ font-size: 18px; color: #111827; }}
  .footer {{ margin-top: 22px; padding-top: 14px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #4b5563; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }}
</style>
</head>
<body>
  <div class="card">
    <div class="top">
      <div>
        <div class="org">FREE AI-POWERED BOOTCAMP SAHIWAL &bull; MIN. OF IT &amp; TELECOM | PSEB | TECH NATION PAKISTAN</div>
        <h1>Student Result Card</h1>
      </div>
      <div class="status">{safe_status}</div>
    </div>
    <div class="meta">
      <div><strong>Student Name:</strong> {safe_name}</div>
      <div><strong>Roll Number:</strong> {safe_roll}</div>
    </div>
    <table>
      <thead><tr><th>Subject</th><th style="text-align:right;">Marks</th><th style="text-align:right;">Status</th></tr></thead>
      <tbody>{''.join(rows_html)}</tbody>
    </table>
    <div class="summary">
      <div class="box"><span>Total Marks</span><strong>{total_marks} / {max_marks}</strong></div>
      <div class="box"><span>Percentage</span><strong>{percentage:.2f}%</strong></div>
      <div class="box"><span>Grade</span><strong>{safe_grade}</strong></div>
    </div>
    {fail_notice}
    <div class="footer">
      <span>Website: https://www.muhammadisrar.online</span>
      <span>Contact: muhammadisrar0328@gmail.com</span>
    </div>
  </div>
</body>
</html>
"""
    file_path.write_text(html_content, encoding="utf-8")
    return str(file_path)


def main():
    """Run the Student Result Card Generator program."""
    while True:
        student_name = format_name(input("Enter Student Name: "))
        if student_name:
            break
        print("Invalid name. Please enter a valid name without control characters.")

    roll_number = get_valid_roll_number()

    subjects = [
        "Programming Fundamentals",
        "Web & UI Engineering",
        "Database Systems",
        "AI & Data Basics",
        "Cybersecurity Essentials",
    ]

    subjects_data = {}
    for subject in subjects:
        subjects_data[subject] = get_valid_marks(subject)

    marks_values = list(subjects_data.values())
    total_marks = sum(marks_values)
    max_marks = len(subjects) * 100
    percentage = calculate_percentage(total_marks, max_marks)
    grade = get_grade(percentage)
    failed_subjects = get_failed_subjects(subjects_data)
    status = determine_status(marks_values, percentage)

    card_output = build_result_card_text(
        student_name=student_name,
        roll_number=roll_number,
        subjects_data=subjects_data,
        total_marks=total_marks,
        max_marks=max_marks,
        percentage=percentage,
        grade=grade,
        status=status,
        failed_subjects=failed_subjects,
    )
    print(card_output)

    save_choice = sanitize_text(input("Export downloadable HTML result card? (y/n): ")).lower()
    if save_choice in ("y", "yes"):
        saved_path = export_html_card(
            student_name=student_name,
            roll_number=roll_number,
            subjects_data=subjects_data,
            total_marks=total_marks,
            max_marks=max_marks,
            percentage=percentage,
            grade=grade,
            status=status,
            failed_subjects=failed_subjects,
        )
        print(f"Saved result card to: {saved_path}")


if __name__ == "__main__":
    main()