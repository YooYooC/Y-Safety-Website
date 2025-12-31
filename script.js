let timer = null;
let secondsLeft = 10;

// Mobile menu toggle
document.getElementById('menuToggle').addEventListener('click', function() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('navLinks').classList.remove('active');
  });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  alert('Thank you for your interest! We will be in touch soon.');
  this.reset();
});

// Prototype buttons
document.getElementById('evalBtn').addEventListener('click', function() {
  evaluate();
});

document.getElementById('resetBtn').addEventListener('click', function() {
  reset();
});

document.getElementById('cancelBtn').addEventListener('click', function() {
  cancelAlert();
});

// Close modal with ESC key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    cancelAlert();
  }
});

function evaluate() {
  let score = 0;
  let reasons = [];

  const hr = parseInt(document.getElementById('hr').value) || 0;
  const temp = parseFloat(document.getElementById('temp').value) || 0;
  const motion = parseInt(document.getElementById('motion').value) || 0;
  const time = parseInt(document.getElementById('time').value) || 0;
  const alone = document.getElementById('alone').value;

  if (hr > 120 || hr < 45) {
    score += 30;
    reasons.push('Abnormal heart rate: ' + hr + ' bpm');
  }

  if (temp > 38 || temp < 35) {
    score += 25;
    reasons.push('Abnormal temperature: ' + temp + '°C');
  }

  if (motion > 7) {
    score += 15;
    reasons.push('High motion intensity: ' + motion + '/10');
  }

  if (time < 5 || time > 22) {
    score += 10;
    reasons.push('Unusual time: ' + time + ':00');
  }

  if (alone === 'yes') {
    score += 20;
    reasons.push('User is alone - increased risk');
  }

  document.getElementById('score').textContent = 'Risk Score: ' + score + ' / 100';

  const list = document.getElementById('reasons');
  list.innerHTML = '';
  
  if (reasons.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'All parameters within normal range ✓';
    list.appendChild(li);
  } else {
    reasons.forEach(function(r) {
      const li = document.createElement('li');
      li.textContent = r;
      list.appendChild(li);
    });
  }

  if (score >= 30) {
    document.getElementById('status').textContent = '⚠️ ALERT';
    document.getElementById('status').className = 'status alert';
    startEscalation();
  } else {
    document.getElementById('status').textContent = '✓ NORMAL';
    document.getElementById('status').className = 'status normal';
    stopEscalation();
  }
}

function startEscalation() {
  if (timer) clearInterval(timer);
  secondsLeft = 10;
  document.getElementById('alertModal').style.display = 'flex';
  updateCountdown();

  timer = setInterval(function() {
    secondsLeft--;
    updateCountdown();
    if (secondsLeft <= 0) {
      clearInterval(timer);
      timer = null;
      document.getElementById('alertModal').style.display = 'none';
      alert('Emergency services have been contacted.');
    }
  }, 1000);
}

function stopEscalation() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  document.getElementById('alertModal').style.display = 'none';
}

function cancelAlert() {
  stopEscalation();
  alert('Alert cancelled. Stay safe!');
}

function updateCountdown() {
  document.getElementById('countdown').textContent = 'Emergency services will be contacted in ' + secondsLeft + ' seconds...';
}

function reset() {
  document.getElementById('hr').value = '84';
  document.getElementById('temp').value = '37.0';
  document.getElementById('motion').value = '2';
  document.getElementById('time').value = '14';
  document.getElementById('alone').value = 'no';
  document.getElementById('status').textContent = 'AWAITING DATA';
  document.getElementById('status').className = 'status normal';
  document.getElementById('score').textContent = 'Risk Score: — / 100';
  document.getElementById('reasons').innerHTML = '<li>Click "Detect & Evaluate" to begin analysis</li>';
  stopEscalation();
}
