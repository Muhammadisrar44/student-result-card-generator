PASS_MARK = 50
MIN_MARK = 0
MAX_MARK = 100


def get_valid_student_count():
    # Ask for a positive integer representing the total number of students in the class.
    while True:
        raw_count = input("Enter number of students in the class: ").strip()
        if raw_count.isdigit() and int(raw_count) > 0:
            return int(raw_count)
        print("Invalid input. Please enter a whole number greater than 0.")


def get_valid_mark(student_name):
    # Prompt for and validate a student's mark between 0 and 100, re-asking if invalid.
    while True:
        raw_mark = input(f"Enter marks for {student_name} ({MIN_MARK}-{MAX_MARK}): ").strip()
        try:
            mark = float(raw_mark)
            if MIN_MARK <= mark <= MAX_MARK:
                return int(mark) if mark.is_integer() else round(mark, 2)
        except ValueError:
            pass
        print(f"Invalid marks. Please enter a number between {MIN_MARK} and {MAX_MARK}.")


def clean_student_name(raw_name):
    # Clean and format a student's name by stripping extra spaces and using title case.
    cleaned = " ".join(raw_name.strip().split()).title()
    return cleaned if cleaned else "Unnamed Student"


def find_scorers_by_extreme(names, marks, target_value):
    # Return all student names whose marks match the given highest or lowest score.
    return [names[i] for i in range(len(marks)) if marks[i] == target_value]


def analyze_class_marks(names, marks):
    # Calculate class average, highest/lowest scores with scorers, pass/fail counts, above-average students, and sorted marks.
    total_students = len(marks)
    class_average = sum(marks) / total_students

    highest_mark = max(marks)
    lowest_mark = min(marks)
    highest_scorers = find_scorers_by_extreme(names, marks, highest_mark)
    lowest_scorers = find_scorers_by_extreme(names, marks, lowest_mark)

    passed_count = sum(1 for m in marks if m >= PASS_MARK)
    failed_count = total_students - passed_count

    above_average_students = [
        f"{names[i]} ({marks[i]})"
        for i in range(total_students)
        if marks[i] > class_average
    ]

    sorted_marks_desc = sorted(marks, reverse=True)
    ranked_records = sorted(
        zip(marks, names),
        key=lambda item: (-item[0], item[1])
    )

    return {
        "total_students": total_students,
        "average": round(class_average, 2),
        "highest_mark": highest_mark,
        "highest_scorers": highest_scorers,
        "lowest_mark": lowest_mark,
        "lowest_scorers": lowest_scorers,
        "passed_count": passed_count,
        "failed_count": failed_count,
        "above_average_students": above_average_students,
        "sorted_marks_desc": sorted_marks_desc,
        "ranked_records": ranked_records,
    }


def print_analysis_report(summary):
    # Display a clean formatted class marks analysis report in the terminal.
    print("\n" + "=" * 54)
    print("           CLASS MARKS ANALYZER REPORT")
    print("=" * 54)
    print(f"Total Students       : {summary['total_students']}")
    print(f"Class Average        : {summary['average']:.2f}")
    print(
        f"Highest Marks        : {summary['highest_mark']} "
        f"by {', '.join(summary['highest_scorers'])}"
    )
    print(
        f"Lowest Marks         : {summary['lowest_mark']} "
        f"by {', '.join(summary['lowest_scorers'])}"
    )
    print(f"Passed (>= {PASS_MARK})      : {summary['passed_count']}")
    print(f"Failed (< {PASS_MARK})       : {summary['failed_count']}")

    if summary["above_average_students"]:
        print(f"Above Class Average  : {', '.join(summary['above_average_students'])}")
    else:
        print("Above Class Average  : None")

    print(f"Sorted Marks (H -> L): {summary['sorted_marks_desc']}")
    print("-" * 54)
    print("Student Ranking (Highest to Lowest):")
    for rank, (score, student) in enumerate(summary["ranked_records"], start=1):
        status = "Pass" if score >= PASS_MARK else "Fail"
        print(f"  {rank}. {student:<22} | {score:>6} | {status}")
    print("=" * 54)


def main():
    # Coordinate input collection, list population, analysis, and report output.
    student_names = []
    student_marks = []

    count = get_valid_student_count()
    for index in range(count):
        print(f"\n--- Student {index + 1} of {count} ---")
        raw_name = input("Enter student name: ")
        formatted_name = clean_student_name(raw_name)
        mark = get_valid_mark(formatted_name)

        # Store names and marks in separate lists using append().
        student_names.append(formatted_name)
        student_marks.append(mark)

    summary = analyze_class_marks(student_names, student_marks)
    print_analysis_report(summary)


if __name__ == "__main__":
    main()