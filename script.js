const input = document.getElementById('pwInput');
const result = document.getElementById('result');

input.addEventListener('input', function() {
  const password = input.value;

  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  let strength = '';
  if (score <= 2) strength = 'Weak';
  else if (score <= 4) strength = 'Medium';
  else strength = 'Strong';

  result.textContent = 'Strength: ' + strength + ' (' + score + '/6)';

  const bar = document.getElementById('strengthBar');
  if (score <= 2) {
    bar.style.width = '33%';
    bar.style.background = 'red';
  } else if (score <= 4) {
    bar.style.width = '66%';
    bar.style.background = 'orange';
  } else {
    bar.style.width = '100%';
    bar.style.background = 'green';
  }

  const suggestionBox = document.getElementById('suggestions');
  suggestionBox.innerHTML = '';
  let tips = [];

  if (password.length < 12) tips.push('Use at least 12 characters');
  if (!/[A-Z]/.test(password)) tips.push('Add uppercase letters (A-Z)');
  if (!/[a-z]/.test(password)) tips.push('Add lowercase letters (a-z)');
  if (!/[0-9]/.test(password)) tips.push('Add numbers (0-9)');
  if (!/[^A-Za-z0-9]/.test(password)) tips.push('Add special symbols like @, #, $, !');
  if (/(.)\1\1/.test(password)) tips.push('Avoid repeating characters like aaa or 111');

  tips.forEach(function(tip) {
    const li = document.createElement('li');
    li.textContent = tip;
    suggestionBox.appendChild(li);
  });
});

function generateStrongPassword(password) {
  const charMap = {
    'a': '@', 'e': '3', 'i': '!', 'o': '0', 's': '$'
  };

  let newPassword = password
    .split('')
    .map(char => {
      if (charMap[char.toLowerCase()]) return charMap[char.toLowerCase()];
      if (Math.random() > 0.5) return char.toUpperCase();
      return char;
    })
    .join('');

  if (!/[0-9]/.test(newPassword)) newPassword += '99';
  if (!/[^A-Za-z0-9]/.test(newPassword)) newPassword += '#!';
  if (newPassword.length < 12) newPassword += '@Secure1';

  return newPassword;
}

document.getElementById('generateBtn').addEventListener('click', function() {
  const password = input.value;
  if (!password) {
    alert('Please enter a password first!');
    return;
  }

  const strong = generateStrongPassword(password);
  const display = document.getElementById('generatedPassword');
  display.textContent = 'Suggested: ' + strong;

  const copyBtn = document.getElementById('copyBtn');
  copyBtn.style.display = 'inline';
  copyBtn.onclick = function() {
    navigator.clipboard.writeText(strong);
    copyBtn.textContent = 'Copied! ✅';
    setTimeout(() => copyBtn.textContent = 'Copy Password', 2000);
  };
});
document.getElementById('eyeIcon').addEventListener('click', function() {
  const pwInput = document.getElementById('pwInput');
  const eyeSvg = document.getElementById('eyeSvg');
  if (pwInput.type === 'password') {
    pwInput.type = 'text';
    eyeSvg.style.stroke = '#333';
  } else {
    pwInput.type = 'password';
    eyeSvg.style.stroke = '#888';
  }
});