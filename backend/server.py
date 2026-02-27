from flask import Flask, request, jsonify
from flask_cors import CORS
import fitz

from ai_engine.gap_engine import analyze_resume

app = Flask(__name__)
CORS(app)


def extract_text_from_pdf(file):
    text = ""
    pdf = fitz.open(stream=file.read(), filetype="pdf")
    for page in pdf:
        text += page.get_text()
    return text


@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Backend is running successfully!"})


@app.route("/analyze", methods=["POST"])
def analyze():

    if "resume" not in request.files:
        return jsonify({"error": "Resume file missing"}), 400

    resume_file = request.files["resume"]
    job_description = request.form.get("job_description")

    if not job_description:
        return jsonify({"error": "Job description missing"}), 400

    resume_text = extract_text_from_pdf(resume_file)

    result = analyze_resume(resume_text, job_description)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, port=5000)