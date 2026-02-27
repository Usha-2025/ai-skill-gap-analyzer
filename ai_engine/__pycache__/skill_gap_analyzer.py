def analyze_skill_gap(user_skills, job_skills):
    
    matched_skills = []
    missing_skills = []

    for skill in job_skills:
        if skill in user_skills:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    match_percentage = (len(matched_skills) / len(job_skills)) * 100

    return matched_skills, missing_skills, match_percentage