skills_list = [
    "python",
    "machine learning",
    "sql",
    "html",
    "css",
    "javascript",
    "react",
    "java",
    "deep learning"
]

def extract_skills(resume_text):
    found_skills = []

    for skill in skills_list:
        if skill in resume_text:
            found_skills.append(skill)

    return found_skills