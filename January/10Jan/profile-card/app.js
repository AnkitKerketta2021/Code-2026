/* ===============================
   RANGE VALUE HANDLING (FIXED)
================================ */
const rangeMap = {
  tech: 'tVal',
  social: 'sVal',
  explorer: 'eVal',
  stabilizer: 'stVal'
};

Object.keys(rangeMap).forEach(id => {
  const input = document.getElementById(id);
  const span = document.getElementById(rangeMap[id]);

  if (!input || !span) return;

  input.addEventListener('input', () => {
    span.textContent = input.value;
  });
});

/* ===============================
   IMAGE UPLOAD
================================ */
let imageData = '';

const imageInput = document.getElementById('imageInput');
if (imageInput) {
  imageInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => imageData = reader.result;
    reader.readAsDataURL(file);
  });
}

/* ===============================
   CREATE PROFILE
================================ */
function createProfile() {
  document.getElementById('formView').style.display = 'none';
  document.getElementById('profileView').style.display = 'block';

  profileImg.src = imageData || '';
  profileName.textContent = nameInput.value || '';
  profileAge.textContent = ageInput.value ? `Age ${ageInput.value}` : '';

  stats.innerHTML = '';
  addStat('Technical', tech.value);
  addStat('Social', social.value);
  addStat('Explorer', explorer.value);
  addStat('Stabilizer', stabilizer.value);
}

/* ===============================
   ADD STAT BAR
================================ */
function addStat(name, value) {
  stats.insertAdjacentHTML('beforeend', `
    <div class="stat">
      <label>${name} <span>${value}%</span></label>
      <div class="bar">
        <div class="fill" style="width:${value}%"></div>
      </div>
    </div>
  `);
}

/* ===============================
   EDIT & RESET
================================ */
function editProfile() {
  document.getElementById('formView').style.display = 'block';
  document.getElementById('profileView').style.display = 'none';
}

function resetProfile() {
  location.reload();
}
