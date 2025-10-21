import type { Code } from './types';

// A simple placeholder avatar image as a Base64 Data URL
const defaultAvatarBase64 = 'data:image/png;base64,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Dw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8PDw8PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8PDw8Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6PDw8Ojo6Ojo6Ojo6Ojo6Ojo6Ojo6PDw8Ojo6Ojo6Ojo6PDw8Ojo6PDw8Ojo6Ojo6PDw8PDw8Ojo6Ojo6Ojo6PDw8Ojo6PDw8PDw8Ojo6PDw8PDw8PDw8PDw8PDw8PDw8Ojo6PDw8PDw8PDw8PDw8Ojo6PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw...';

export const initialCode: Code = {
  htmlFiles: [
    {
      id: 'html-initial',
      name: 'index.html',
      content: `
<div class="card">
  <img src="assets/profile-pic.png" alt="Profile Picture" class="profile-pic">
  <h1 class="name">Jane Doe</h1>
  <h2 class="title">Frontend Developer</h2>
  <div class="social-links">
    <a href="#" aria-label="Twitter"><i class="icon-twitter"></i></a>
    <a href="#" aria-label="LinkedIn"><i class="icon-linkedin"></i></a>
    <a href="#" aria-label="GitHub"><i class="icon-github"></i></a>
  </div>
  <button id="contactBtn">Contact Me</button>
</div>
`
    }
  ],
  cssFiles: [
    {
      id: 'css-initial',
      name: 'style.css',
      content: `
/* Add some cool icon fonts */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css');
/* Map icons to classes */
.icon-twitter:before { content: "\\f099"; }
.icon-linkedin:before { content: "\\f0e1"; }
.icon-github:before { content: "\\f09b"; }
[class*="icon-"]:before {
  font-family: FontAwesome;
  font-style: normal;
  font-weight: normal;
  speak: none;
  display: inline-block;
  text-decoration: inherit;
  width: 1em;
  text-align: center;
  font-variant: normal;
  text-transform: none;
  line-height: 1em;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #1a202c; /* A dark background */
  font-family: 'Inter', sans-serif;
}

.card {
  background-color: #2d3748;
  color: white;
  padding: 40px 20px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  width: 300px;
}

.card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
}

.profile-pic {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid #4a5568;
  object-fit: cover;
  margin-bottom: 20px;
}

.name {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

.title {
  font-size: 16px;
  font-weight: 300;
  color: #a0aec0;
  margin: 5px 0 20px;
}

.social-links {
  margin-bottom: 25px;
}

.social-links a {
  color: #a0aec0;
  margin: 0 15px;
  font-size: 24px;
  transition: color 0.3s ease;
}

.social-links a:hover {
  color: #63b3ed; /* A nice blue for hover */
}

button {
  background-color: #2b6cb0;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

button:hover {
  background-color: #3182ce;
  transform: scale(1.05);
}
`
    }
  ],
  files: [
    {
      id: `file-${Date.now()}`,
      name: 'script.js',
      content: `
document.getElementById('contactBtn').addEventListener('click', () => {
  alert('Thanks for your interest! You can reach me at jane.doe@example.com.');
});
`,
    }
  ],
  assets: [
    {
        id: 'asset-initial',
        name: 'profile-pic.png',
        content: defaultAvatarBase64,
    }
  ],
};