import portraitImage from "../assets/image/portrait.jpg";
import aboutImage from "../assets/image/about.jpeg";
import CV from "../assets/aarju_taujale.pdf";
import AT from "../assets/image/AT.png";

export const profile = {
  name: "Aarju Taujale",
  brand: AT,
  email: "aarjutaujale1@gmail.com",

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact", arrow: true },
  ],

  hero: {
    greeting: "Hi, I'm",
    name: "Aarju Taujale",
    intro:
      "I enjoy turning ideas into thoughtful digital experiences, exploring how things work, and building for the web.",
    primaryCta: { label: "Download CV", href: CV, download: "Aarju_Taujale_CV.pdf" },
    secondaryCta: { label: "Let's Connect", href: "#contact" },
    availability: "Available for work",
    location: { label: "Based in Banepa, Nepal", href: "#contact" },
    scrollHint: { label: "Scroll to get to know me", href: "#about" },
  },

  portrait: {
    image: portraitImage,
    imageAlt: "My portrait",
    placeholderText: "you",
    placeholderLabel: "Place your portrait here",
    caption: "01 / The human behind the screen",
  },

   about: {
    number: "01",
    eyebrow: "About",
    heading: "Curious by nature, building with purpose.",
    paragraphs: [
      "I'm a Computer Science undergraduate at Kathmandu University interested in web development, technology, and problem-solving. I enjoy turning ideas into practical applications, exploring new technologies, and creating experiences that are both useful and enjoyable.",
      "I believe good development goes beyond making things work. It's about understanding problems, paying attention to details, and always being open to learning. Beyond coding, I enjoy exploring new ideas and discovering new things.",
    ],
    image: aboutImage,
    imageAlt: "my photo",
    imagePlaceholder: "photo",
  },
  

    contact: {
    number: "05",
    label: "Contact",
    headingStart: "Get in",
    headingAccent: "touch.",
    intro: "Have an opportunity or an idea? I'd love to hear from you.",
    availability: "Open to New Opportunities",
    note: "",
    phone: "9761735638",
    formEndpoint: "",
  },

  socials: [
    { label: "GitHub", href: "https://github.com/aarjuuu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aarju-taujale-9335242a2/" },
  ],
};
