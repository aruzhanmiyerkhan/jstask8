const nameInput = document.getElementById('name');
const numberInput = document.getElementById('number');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');
const cvcInput = document.getElementById('cvc');

const displayName = document.getElementById('display-name');
const displayNumber = document.getElementById('display-number');
const displayDate = document.getElementById('display-date');
const displayCvc = document.getElementById('display-cvc');

// Обновление имени
nameInput.addEventListener('input', () => {
    displayName.textContent = nameInput.value || "JANE APPLESEED";
});

// Обновление номера с пробелами каждые 4 цифры
numberInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || "";
    e.target.value = formattedValue;
    displayNumber.textContent = formattedValue || "0000 0000 0000 0000";
});

// Обновление даты
function updateDate() {
    const mm = monthInput.value || "00";
    const yy = yearInput.value || "00";
    displayDate.textContent = `${mm}/${yy}`;
}

monthInput.addEventListener('input', updateDate);
yearInput.addEventListener('input', updateDate);

// Обновление CVC
cvcInput.addEventListener('input', () => {
    displayCvc.textContent = cvcInput.value || "000";
});