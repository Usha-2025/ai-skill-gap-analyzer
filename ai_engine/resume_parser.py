from skill_extractor import extract_skills
from gap_engine import analyze_skill_gap

def extract_resume_text(file_path):
    with open(file_path, "r") as file:
        text = file.read()
    return text.lower()


if __name__ == "__main__":

    resume_text = extract_resume_text("ai_engine/sample_resume.txt")

    user_skills = extract_skills(resume_text)

    job_required_skills = [
        "python",
        "machine learning",
        "sql",
        "deep learning",
        "statistics"
    ]

    matched, missing, score = analyze_skill_gap(user_skills, job_required_skills)

    print("User Skills:", user_skills)
    print("Matched Skills:", matched)
    print("Missing Skills:", missing)
    print("Skill Match Percentage:", score)