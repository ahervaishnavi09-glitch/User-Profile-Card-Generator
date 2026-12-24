const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const skillsInput = document.getElementById("skills");

function updatePreview() {
  const name = nameInput.value.trim();
  const bio = bioInput.value.trim();
  const skills = skillsInput.value.split(",").map(item => item.trim()).filter(Boolean).slice(0, 12);

  document.getElementById("previewAvatar").textContent = name ? name.charAt(0).toUpperCase() : "Y";
  document.getElementById("previewName").textContent = name || "Your Name";
  document.getElementById("previewBio").textContent = bio || "Your short bio will appear here after you start typing.";

  const skillBox = document.getElementById("previewSkills");
  skillBox.replaceChildren();
  (skills.length ? skills : ["Your skills"]).forEach(skill => {
    const tag = document.createElement("span");
    tag.className = "skill";
    tag.textContent = skill;
    skillBox.appendChild(tag);
  });
}

[nameInput, bioInput, skillsInput].forEach(input => input.addEventListener("input", updatePreview));
updatePreview();
