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

  if (password.length < 12)
    tips.push('Use at least 12 characters');
  if (!/[A-Z]/.test(password))
    tips.push('Add uppercase letters (A-Z)');
  if (!/[a-z]/.test(password))
    tips.push('Add lowercase letters (a-z)');
  if (!/[0-9]/.test(password))
    tips.push('Add numbers (0-9)');
  if (!/[^A-Za-z0-9]/.test(password))
    tips.push('Add special symbols like @, #, $, !');
  if (/(.)\1\1/.test(password))
    tips.push('Avoid repeating characters like aaa or 111');

  tips.forEach(function(tip) {
    const li = document.createElement('li');
    li.textContent = tip;
    suggestionBox.appendChild(li);
  });
});
document.getElementById('aiBtn').addEventListener('click', async function() {
  const password = input.value;
  if (!password) {
    alert('Please enter a password first!');
    return;
  }

  const btn = document.getElementById('aiBtn');
  btn.textContent = 'Analyzing...';
  btn.disabled = true;

  const prompt = `You are a cybersecurity expert. A user has a password with these properties:
  - Length: ${password.length} characters
  - Has uppercase: ${/[A-Z]/.test(password)}
  - Has numbers: ${/[0-9]/.test(password)}
  - Has symbols: ${/[^A-Za-z0-9]/.test(password)}
  Give 2 short security tips to improve this password. Max 50 words.`;

  try {
    const response = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + HF_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: prompt })
    });

    const data = await response.json();
    document.getElementById('aiResult').textContent = data[0].generated_text.replace(prompt, '').trim();
  } catch (err) {
    document.getElementById('aiResult').textContent = 'Could not fetch AI response. Try again!';
  }

  btn.textContent = 'Get AI Suggestions';
  btn.disabled = false;
});