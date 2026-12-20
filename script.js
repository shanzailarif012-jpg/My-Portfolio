document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Theme & Accent Persistence
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('shanzail_theme') || 'dark';
  const savedAccent = localStorage.getItem('shanzail_accent') || 'violet';
  html.setAttribute('data-theme', savedTheme);
  html.setAttribute('data-accent', savedAccent);

  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('shanzail_theme', next);
    showToast(`Switched to ${next} mode`);
  });

  document.querySelectorAll('[data-set-accent]').forEach(btn => {
    btn.addEventListener('click', () => {
      const accent = btn.getAttribute('data-set-accent');
      html.setAttribute('data-accent', accent);
      localStorage.setItem('shanzail_accent', accent);
      showToast(`Theme accent: ${accent}`);
    });
  });

  // 3. Mobile Menu
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  mobileToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 4. Scroll Progress, Active Nav & Top Button
  const scrollProgress = document.getElementById('scrollProgress');
  const topBtn = document.getElementById('topBtn');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (topBtn) topBtn.style.display = scrollTop > 400 ? 'block' : 'none';

    sections.forEach(sec => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollTop >= top && scrollTop < top + height) {
        navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  });

  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 5. Custom Cursor
  const cursor = document.getElementById('customCursor');
  document.addEventListener('mousemove', (e) => {
    if (cursor) {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }
  });

  // 6. Typing Animation
  const typingEl = document.getElementById('typing');
  const words = [
    'Backend Developer',
    'AI Developer',
    'Python Programmer',
    'Problem Solver',
    'Debugging Expert'
  ];
  let wIdx = 0, cIdx = 0, deleting = false;

  function typeEffect() {
    if (!typingEl) return;
    const current = words[wIdx];
    typingEl.textContent = deleting ? current.substring(0, cIdx--) : current.substring(0, cIdx++);
    let speed = deleting ? 45 : 90;

    if (!deleting && cIdx === current.length + 1) {
      deleting = true;
      speed = 1400;
    } else if (deleting && cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
      speed = 300;
    }
    setTimeout(typeEffect, speed);
  }
  typeEffect();

  // 7. Scroll Reveal & Skill Bars Animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        entry.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = `${bar.dataset.level}%`;
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // 8. Category Filters (Skills, Projects, Timeline)
  function setupFilter(containerId, attrName, itemSelector, itemAttr) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const val = btn.getAttribute(attrName);
      document.querySelectorAll(itemSelector).forEach(item => {
        const match = val === 'all' || item.getAttribute(itemAttr) === val;
        item.classList.toggle('hidden', !match);
      });
    });
  }

  setupFilter('skillFilters', 'data-skill-filter', '.skill-card', 'data-category');
  setupFilter('projectFilters', 'data-project-filter', '#projectsGrid > article', 'data-category');
  setupFilter('timelineFilters', 'data-timeline', '.timeline-item', 'data-type');

  // 9. Project Quick-View Modal
  const projectsData = {
    jarvis: {
      category: 'AI Assistant',
      title: 'Jarvis AI Assistant',
      desc: 'A voice-controlled AI assistant created in Python capable of understanding voice commands, automating desktop tasks, and delivering intelligent responses.',
      highlights: [
        'Speech recognition and natural voice feedback',
        'Automated system workflows and smart command execution',
        'Modular Python architecture for easy feature expansion'
      ],
      tech: ['Python', 'Speech Recognition', 'AI Automation'],
      repo: 'https://github.com/shanzailarif012-jpg/Jarvis-AI-Assistant'
    },
    library: {
      category: 'Python System',
      title: 'Library Management System',
      desc: 'A structured Python-based library management system built to handle book records, lending operations, and inventory tracking cleanly.',
      highlights: [
        'Built using Object-Oriented Programming principles',
        'Persistent data handling for books and issue logs',
        'Clean menu-driven workflow with error handling'
      ],
      tech: ['Python', 'OOP', 'File Handling'],
      repo: 'https://github.com/shanzailarif012-jpg/Python-Projects/tree/main/Project%204%20Library%20Management%20System'
    },
    result: {
      category: 'Data Analysis',
      title: 'Student Result Analyzer',
      desc: 'An automated Python solution to analyze student marks, compute percentages/grades, and summarize class performance accurately.',
      highlights: [
        'Automated grade classification and percentage calculations',
        'Efficient use of Python data structures',
        'Clear summary reports with debugging-tested edge cases'
      ],
      tech: ['Python', 'Data Structures', 'Problem Solving'],
      repo: 'https://github.com/shanzailarif012-jpg/Python-Projects/tree/main/Project%205%20Student%20Result%20Analyzer'
    },
    ticket: {
      category: 'Booking Engine',
      title: 'Fast Ticket Booker',
      desc: 'A fast, reliable ticket reservation application designed to streamline seat selection, fare calculation, and confirmation generation.',
      highlights: [
        'Real-time seat availability validation',
        'Modular Python functions for smooth booking flow',
        'Instant booking summary and fare calculation'
      ],
      tech: ['Python', 'Functions', 'Logic Design'],
      repo: 'https://github.com/shanzailarif012-jpg/Python-Projects/tree/main/Project%206%20Fast%20Ticket%20Booker'
    }
  };

  const projectModal = document.getElementById('projectModal');
  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const data = projectsData[btn.dataset.projectId];
      if (!data) return;
      document.getElementById('modalCategory').textContent = data.category;
      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalDesc').textContent = data.desc;
      document.getElementById('modalHighlights').innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
      document.getElementById('modalTech').innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');
      document.getElementById('modalRepo').href = data.repo;
      projectModal.classList.add('open');
    });
  });

  document.getElementById('closeModal')?.addEventListener('click', () => projectModal.classList.remove('open'));
  projectModal?.addEventListener('click', (e) => { if (e.target === projectModal) projectModal.classList.remove('open'); });

  // 10. Print Resume & Copy Email
  document.getElementById('printResumeBtn')?.addEventListener('click', () => window.print());
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  function copyEmail() {
    const email = copyEmailBtn?.dataset.email || 'shanzailarif012@gmail.com';
    navigator.clipboard.writeText(email)
      .then(() => showToast(`Copied: ${email}`))
      .catch(() => showToast(email));
  }
  copyEmailBtn?.addEventListener('click', copyEmail);

  // 11. Command Palette (Ctrl + K)
  const cmdModal = document.getElementById('cmdModal');
  const cmdInput = document.getElementById('cmdInput');
  const cmdItems = document.querySelectorAll('#cmdList li');

  function openCmd() {
    cmdModal.classList.add('open');
    cmdInput.value = '';
    cmdItems.forEach(li => (li.style.display = 'flex'));
    setTimeout(() => cmdInput.focus(), 50);
  }

  document.getElementById('cmdTrigger')?.addEventListener('click', openCmd);
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdModal.classList.contains('open') ? cmdModal.classList.remove('open') : openCmd();
    }
    if (e.key === 'Escape') {
      cmdModal.classList.remove('open');
      projectModal.classList.remove('open');
    }
  });

  cmdModal?.addEventListener('click', (e) => { if (e.target === cmdModal) cmdModal.classList.remove('open'); });
  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.toLowerCase();
    cmdItems.forEach(li => {
      li.style.display = li.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
    });
  });

  cmdItems.forEach(li => {
    li.addEventListener('click', () => {
      const action = li.dataset.cmd;
      cmdModal.classList.remove('open');
      if (action === 'cv') window.open('assets/Muhammad_Shanzail_Backend_Developer_CV.pdf', '_blank');
      else if (action === 'print') window.print();
      else if (action === 'whatsapp') window.open('https://wa.me/923183779968', '_blank', 'noopener');
      else if (action === 'theme') themeToggle.click();
      else if (action === 'copy') copyEmail();
      else if (action.startsWith('nav:')) {
        document.querySelector(action.replace('nav:', ''))?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 12. Direct WhatsApp & Email Quick Chat (No Database)
  const contactForm = document.getElementById('contactForm');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

  sendWhatsappBtn?.addEventListener('click', () => {
    if (!contactForm.reportValidity()) return;
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMsg').value.trim();

    const waText = `Assalam-o-Alaikum Shanzail!\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${msg}`;
    const waUrl = `https://wa.me/923183779968?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank', 'noopener');
    showToast('Opening WhatsApp...');
    contactForm.reset();
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMsg').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);
    window.location.href = `mailto:shanzailarif012@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your Email app...');
    contactForm.reset();
  });

  // 13. Toast Helper
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
});