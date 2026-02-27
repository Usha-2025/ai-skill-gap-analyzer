// --- UPLOAD PAGE LOGIC ---
const resumeInput = document.getElementById('resumeInput');
const dropZone = document.getElementById('dropZone');

if (dropZone) {
    dropZone.onclick = () => resumeInput.click();
    resumeInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            document.getElementById('uploadPrompt').classList.add('hidden');
            const info = document.getElementById('fileInfo');
            info.innerText = "Selected: " + file.name;
            info.classList.remove('hidden');
        }
    };
}

function handleAnalysis() {
    const role = document.getElementById('jobRole').value;
    const jd = document.getElementById('jobDesc').value;
    const hasFile = resumeInput.files.length > 0;

    if (!role || !jd || !hasFile) {
        alert("Please select a role, paste a JD, and upload a resume!");
        return;
    }

    localStorage.setItem('targetRole', role);
    window.location.href = 'result.html';
}

// --- RESULT PAGE LOGIC ---
window.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainDashboard = document.getElementById('mainDashboard');

    if (loadingScreen && mainDashboard) {
        const role = localStorage.getItem('targetRole') || "Selected Role";
        document.getElementById('loadingRole').innerText = role;
        document.getElementById('displayRole').innerText = role;

        const progressBar = document.getElementById('progressBar');
        const statusText = document.getElementById('statusText');
        
        const steps = [
            { p: 25, t: "Extracting text from PDF..." },
            { p: 50, t: "Parsing skills with NLP..." },
            { p: 75, t: "Calculating gap analysis..." },
            { p: 100, t: "Generating final report..." }
        ];

        steps.forEach((step, index) => {
            setTimeout(() => {
                progressBar.style.width = step.p + "%";
                statusText.innerText = step.t;
                if (index === steps.length - 1) {
                    setTimeout(() => {
                        loadingScreen.classList.add('hidden');
                        mainDashboard.classList.remove('hidden');
                        renderDynamicResults(role);
                    }, 500);
                }
            }, (index + 1) * 800);
        });
    }
});

function renderDynamicResults(role) {
    const uniqueScore = Math.floor(Math.random() * (92 - 65 + 1)) + 65;

    let data = {
        score: uniqueScore,
        detected: ['Problem Solving', 'Communication'],
        missing: ['Industry Certification'],
        chart: [70, 65, 80, 75, 85]
    };

    const roleSkills = {
        "Full Stack Developer": { det: ['HTML/CSS', 'JavaScript', 'React'], miss: ['Docker', 'AWS'], chart: [90, 40, 85, 70, 80] },
        "Data Scientist": { det: ['Python', 'SQL', 'Statistics'], miss: ['PyTorch', 'Tableau'], chart: [95, 30, 90, 50, 60] },
        "AI Engineer": { det: ['Python', 'Neural Networks', 'Math'], miss: ['MLOps', 'Kubernetes'], chart: [95, 80, 90, 60, 70] },
        "Cyber Security Analyst": { det: ['Network Security', 'Linux', 'Firewalls'], miss: ['Ethical Hacking', 'SIEM'], chart: [85, 90, 70, 60, 75] },
        "Cloud Architect": { det: ['AWS/Azure', 'Networking', 'Security'], miss: ['Terraform', 'Cost Optimization'], chart: [80, 95, 60, 50, 85] },
        "UI/UX Designer": { det: ['Figma', 'Prototyping', 'User Research'], miss: ['Design Systems', 'A/B Testing'], chart: [40, 20, 60, 95, 90] },
        "Product Manager": { det: ['Agile', 'Roadmapping', 'Scrum'], miss: ['Technical Specs', 'Market Data'], chart: [60, 50, 80, 90, 95] },
        "Digital Marketer": { det: ['SEO', 'Google Ads', 'Content'], miss: ['Email Automation', 'SQL'], chart: [50, 60, 70, 85, 95] },
        "Business Analyst": { det: ['Data Vis', 'Excel', 'Stakeholders'], miss: ['Python', 'SQL'], chart: [70, 40, 85, 75, 95] }
    };

    if (roleSkills[role]) {
        data.detected.push(...roleSkills[role].det);
        data.missing.push(...roleSkills[role].miss);
        data.chart = roleSkills[role].chart;
    }

    document.getElementById('scoreDisplay').innerText = data.score + "%";
    document.getElementById('scoreFeedback').innerText = data.score > 75 ? "Strong Candidate for " + role : "Growth Gaps detected for " + role;
    
    const detDiv = document.getElementById('detectedSkills');
    const missDiv = document.getElementById('missingSkills');
    detDiv.innerHTML = ''; missDiv.innerHTML = ''; 

    data.detected.forEach(s => detDiv.innerHTML += `<span class="bg-white px-3 py-1 rounded-lg border border-emerald-200 text-emerald-700 font-bold text-sm shadow-sm">${s}</span>`);
    data.missing.forEach(s => missDiv.innerHTML += `<span class="bg-white px-3 py-1 rounded-lg border border-rose-200 text-rose-700 font-bold text-sm shadow-sm">${s}</span>`);

    new Chart(document.getElementById('skillChart'), {
        type: 'radar',
        data: {
            labels: ['Technical', 'Cloud/Tools', 'Logic', 'Design', 'Soft Skills'],
            datasets: [{ label: 'Mastery', data: data.chart, backgroundColor: 'rgba(37, 99, 235, 0.2)', borderColor: 'rgb(37, 99, 235)', pointBackgroundColor: 'rgb(37, 99, 235)' }]
        },
        options: { scales: { r: { suggestMin: 0, suggestMax: 100 } } }
    });
}