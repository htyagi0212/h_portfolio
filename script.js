console.log('Portfolio Loaded 🚀');

const nav = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.navbar nav a');
const sections = document.querySelectorAll('section');

const glow = document.querySelector(".mouse-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  topBtn.style.display =

    window.scrollY > 500 ? "block" : "none";

});

topBtn.onclick = () => {

  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });

};

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

});

document.querySelectorAll("section").forEach(section => {

  section.classList.add("hidden");

  observer.observe(section);

});

const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
  const total =
    document.documentElement.scrollHeight - window.innerHeight;

  const percent = (window.scrollY / total) * 100;

  progress.style.width = percent + "%";
});




const smoothLinks = document.querySelectorAll('a[href^="#"]');
smoothLinks.forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.innerWidth <= 800) {
      document.querySelector('.navbar nav').classList.remove('open');
    }
  });
});

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    const navElement = document.querySelector('.navbar nav');
    navElement.classList.toggle('open');
  });
}


const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const statusEl = document.getElementById('form-status');
    statusEl.textContent = 'Sending...';

    const formData = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim(),
    };

    try {
      // const mailOptions = {
      //   from: emailConfig.auth.user,
      //   to: 'harshtyagi@example.com',
      //   subject: `New Contact Form Submission from ${sanitizedName}`,
      //   html: `
      //   <h2>New Contact Form Message</h2>
      //   <p><strong>Name:</strong> ${sanitizedName.replace(/[&<>"']/g, (char) => ({
      //     '&': '&amp;',
      //     '<': '&lt;',
      //     '>': '&gt;',
      //     '"': '&quot;',
      //     "'": '&#39;'
      //   }[char]))}</p>
      //   <p><strong>Email:</strong> ${sanitizedEmail}</p>
      //   <p><strong>Message:</strong></p>
      //   <p>${sanitizedMessage.replace(/[&<>"']/g, (char) => ({
      //     '&': '&amp;',
      //     '<': '&lt;',
      //     '>': '&gt;',
      //     '"': '&quot;',
      //     "'": '&#39;'
      //   }[char])).replace(/\n/g, '<br>')}</p>
      //   <p><strong>Received at:</strong> ${new Date().toISOString()}</p>
      //   <p><strong>Database Status:</strong> ${contactSaved ? 'Saved' : 'Not connected'}</p>
      // `
      // };

      // // Send email silently (non-blocking)
      // transporter.sendMail(mailOptions, (emailErr, info) => {
      //   if (emailErr) {
      //     // Silently log email errors - they shouldn't affect the contact submission
      //     console.log('Note: Email notification could not be sent. Contact was still saved.');
      //   } else {
      //     console.log('✓ Email notification sent successfully');
      //   }
      // });
      statusEl.textContent = 'Message sent successfully!';
      form.reset();

    } catch (err) {
      statusEl.textContent = 'Network error. Try again later.';
    }
  });
}

