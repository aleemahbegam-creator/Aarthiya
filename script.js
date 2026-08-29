// Internship database

const internships = [
    {
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        location: "Remote",
        skills: ["html", "css", "javascript", "react"],
        description: "Work on websites and user interfaces."
    },

    {
        title: "Backend Developer Intern",
        company: "Code Labs",
        location: "Chennai",
        skills: ["java", "python", "node.js", "sql"],
        description: "Develop APIs and server-side applications."
    },

    {
        title: "Data Science Intern",
        company: "Data Insights",
        location: "Bangalore",
        skills: ["python", "machine learning", "pandas", "sql"],
        description: "Analyze data and build machine learning models."
    },

    {
        title: "Full Stack Developer Intern",
        company: "Web Innovations",
        location: "Remote",
        skills: ["html", "css", "javascript", "node.js", "sql"],
        description: "Build complete web applications."
    },

    {
        title: "Java Developer Intern",
        company: "Software World",
        location: "Hyderabad",
        skills: ["java", "spring", "sql"],
        description: "Develop Java-based software applications."
    },

    {
        title: "UI/UX Design Intern",
        company: "Creative Studio",
        location: "Remote",
        skills: ["figma", "ui design", "ux design", "html", "css"],
        description: "Design attractive and user-friendly interfaces."
    }
];


// Find internships

function findInternships() {

    const input = document
        .getElementById("skillsInput")
        .value
        .toLowerCase();

    const resultsDiv = document.getElementById("results");

    if (input.trim() === "") {

        resultsDiv.innerHTML = `
            <p style="color:red; margin-top:20px;">
                Please enter at least one skill.
            </p>
        `;

        return;
    }


    // Convert user skills into an array

    const userSkills = input
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");


    // Calculate matching internships

    const matchedInternships = internships.map(internship => {

        const matchedSkills = internship.skills.filter(skill =>
            userSkills.includes(skill)
        );

        const percentage =
            (matchedSkills.length / internship.skills.length) * 100;

        return {
            ...internship,
            matchedSkills: matchedSkills,
            percentage: percentage
        };

    });


    // Sort by highest match

    matchedInternships.sort(
        (a, b) => b.percentage - a.percentage
    );


    // Display results

    let html = `
        <h2 class="result-title">
            Matching Internships
        </h2>
    `;


    let found = false;


    matchedInternships.forEach(internship => {

        if (internship.matchedSkills.length > 0) {

            found = true;

            html += `
                <div class="internship">

                    <h3>${internship.title}</h3>

                    <p>
                        <strong>Company:</strong>
                        ${internship.company}
                    </p>

                    <p>
                        <strong>Location:</strong>
                        ${internship.location}
                    </p>

                    <p>
                        ${internship.description}
                    </p>

                    <p>
                        <strong>Matched Skills:</strong>
                        ${internship.matchedSkills.join(", ")}
                    </p>

                    <p class="match">
                        Match: ${Math.round(internship.percentage)}%
                    </p>

                </div>
            `;
        }
    });


    if (!found) {

        html += `
            <div class="internship">
                <h3>No matching internships found</h3>

                <p>
                    Try entering skills such as
                    HTML, CSS, JavaScript, Python, Java or SQL.
                </p>
            </div>
        `;
    }


    resultsDiv.innerHTML = html;
}
