import re

CATEGORIES = {
    "Technical": ["python", "java", "machine learning", "sql"],
    "Cloud": ["aws", "azure", "cloud"],
    "Tools": ["docker", "kubernetes"],
    "Problem Solving": ["algorithms", "data structures"],
    "Soft Skills": ["communication", "leadership"]
}


def extract_skills_by_category(text):
    text = text.lower()
    category_scores = {}
    found_skills = {}

    for category, skills in CATEGORIES.items():
        matched = []
        for skill in skills:
            if re.search(r'\b' + re.escape(skill) + r'\b', text):
                matched.append(skill)

        found_skills[category] = matched
        category_scores[category] = len(matched)

    return found_skills, category_scores


def analyze_resume(resume_text, job_text):

    resume_found, resume_scores = extract_skills_by_category(resume_text)
    job_found, job_scores = extract_skills_by_category(job_text)

    matched_skills = []
    missing_skills = []

    total_job_skills = 0
    total_matched = 0

    chart_data = []

    for category in CATEGORIES.keys():

        resume_set = set(resume_found[category])
        job_set = set(job_found[category])

        matched = resume_set & job_set
        missing = job_set - resume_set

        matched_skills.extend([s.title() for s in matched])
        missing_skills.extend([s.title() for s in missing])

        total_job_skills += len(job_set)
        total_matched += len(matched)

        # Category-wise percentage
        if len(job_set) > 0:
            category_percentage = int((len(matched) / len(job_set)) * 100)
        else:
            category_percentage = 0

        chart_data.append(category_percentage)

    if total_job_skills > 0:
        match_score = int((total_matched / total_job_skills) * 100)
    else:
        match_score = 0

    gap_percentage = 100 - match_score

    return {
        "match_score": match_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "gap_percentage": gap_percentage,
        "chart_data": chart_data
    }