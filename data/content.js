/**
 * ============================================================================
 * Burak Kizil — Personal Academic Website Data
 * ============================================================================
 * Edit this file to update your bio, news, links, or publications.
 *
 * TO ADD OR REPLACE PAPER FIGURES / VIDEOS:
 *   Place your file in `assets/media/` and set `media` on a publication:
 *     media: { type: "image", src: "assets/media/lamp-teaser.webp" }
 *     media: { type: "video", src: "assets/media/auteur.mp4", poster: "assets/media/auteur-teaser.webp" }
 */

window.SITE_DATA = {
  profile: {
    name: "Burak Kizil",
    role: "Doctoral Researcher · UCL",
    location: "London – UK",
    photo: {
      src: "assets/img/portrait-studio.jpg",
      alt: "Portrait of Burak Kizil"
    },
    bioParagraphs: [
      `I am a first-year PhD student at University College London, working under the supervision of Prof. Niloy J. Mitra in the <a href="http://geometry.cs.ucl.ac.uk/" target="_blank" rel="noopener">Smart Geometry Processing Group</a>. My research focuses on neural scene representations for controllable video generation, with a particular interest in camera framing and planning.`,
      `Previously, I completed my MSc in Computer Science and dual BSc degrees in Electrical &amp; Electronics Engineering and Computer Engineering at Koç University. As a graduate research fellow at the <a href="https://cyberiada.github.io/" target="_blank" rel="noopener">KUIS AI Center</a>, I was advised by <a href="https://aykuterdem.github.io/" target="_blank" rel="noopener">Assoc. Prof. Aykut Erdem</a> and <a href="https://web.cs.hacettepe.edu.tr/~erkut/" target="_blank" rel="noopener">Prof. Erkut Erdem</a> during my MSc. I have also spent two summers as a Research Scientist Intern at <a href="https://www.adobe.com/" target="_blank" rel="noopener">Adobe Research</a> in London.`
    ],
    links: [
      {
        label: "Email",
        href: "mailto:burak.kizil.26@ucl.ac.uk",
        icon: "mail",
        copyValue: "burak.kizil.26@ucl.ac.uk"
      },
      {
        label: "Google Scholar",
        href: "https://scholar.google.com/citations?hl=tr&user=q5BcGdcAAAAJ",
        icon: "scholar"
      },
      {
        label: "GitHub",
        href: "https://github.com/mbkizil",
        icon: "github"
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/m-burak-kizil-4bb00b198/",
        icon: "linkedin"
      }
      // Uncomment once you add your CV PDF into assets/:
      // { label: "CV", href: "assets/M_Burak_Kizil_CV.pdf", icon: "cv" }
    ]
  },

  news: [
    {
      date: "Dec 2026",
      text: "Presenting <em>Auteur</em> at NeurIPS'26 (Paris)"
    },
    {
      date: "Oct 2026",
      text: "Started my PhD at UCL!"
    },
    {
      date: "June 2026",
      text: "Presented <em>LAMP</em> at CVPR'26"
    },
    {
      date: "June 2026",
      text: "Interning at Adobe again as Research Scientist"
    }
  ],

  publications: [
    {
      id: "auteur-2026",
      title: "Auteur: Language-Driven Cinematographic Framing for Human-Centric Video Generation",
      authors: [
        "M. Burak Kizil",
        "Enes Sanli",
        "Niloy J. Mitra",
        "Xuelin Chen",
        "Erkut Erdem",
        "Aykut Erdem",
        "Duygu Ceylan"
      ],
      venue: "NeurIPS 2026",
      tldr: "Auteur proposes a semantic representation of actor-relative SE(3) space and translates cinematic natural language instructions into camera trajectories.",
      links: [
        { label: "Project", href: "https://cyberiada.github.io/Auteur/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2606.01900" },
        { label: "Code", href: "https://github.com/mbkizil/Generate-Camera-Trajectory" }
      ],
      bibtex: `@inproceedings{kizil2026auteur,
  title     = {Auteur: Language-Driven Cinematographic Framing for Human-Centric Video Generation},
  author    = {Kizil, M. Burak and Sanli, Enes and Mitra, Niloy J. and Chen, Xuelin and Erdem, Erkut and Erdem, Aykut and Ceylan, Duygu},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026}
}`,
      media: {
        type: "image",
        src: "assets/media/auteur-teaser.webp",
        alt: "Auteur overview showing actor DSL, camera DSL, sparse keyframes, and generated frames"
      }
    },
    {
      id: "lamp-2026",
      title: "LAMP: Language-Assisted Motion Planning for Controllable Video Generation",
      authors: [
        "M. Burak Kizil",
        "Enes Sanli",
        "Niloy J. Mitra",
        "Erkut Erdem",
        "Aykut Erdem",
        "Duygu Ceylan"
      ],
      venue: "CVPR 2026",
      tldr: "Language-assisted motion planning that translates textual intent into structured camera and coarse object trajectories for controllable text-to-video diffusion.",
      links: [
        { label: "Project", href: "https://cyberiada.github.io/LAMP/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2512.03619" },
        { label: "Code", href: "https://github.com/mbkizil/LAMP" }
      ],
      bibtex: `@inproceedings{kizil2026lamp,
  title     = {LAMP: Language-Assisted Motion Planning for Controllable Video Generation},
  author    = {Kizil, M. Burak and Sanli, Enes and Mitra, Niloy J. and Erdem, Erkut and Erdem, Aykut and Ceylan, Duygu},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year      = {2026}
}`,
      media: {
        type: "image",
        src: "assets/media/lamp-teaser.webp",
        alt: "LAMP overview showing DSL motion program, 3D object and camera trajectory, and output video frames"
      }
    },
    {
      id: "tandit-2025",
      title: "Tangent-Plane Diffusion Transformer for High-Quality 360° Panorama Generation",
      authors: [
        "Hakan Capuk",
        "Andrew Bond",
        "M. Burak Kizil",
        "Erkut Erdem",
        "Aykut Erdem"
      ],
      venue: "arXiv 2025",
      tldr: "Geometry-aligned tangent-plane factorization enabling pretrained Diffusion Transformers to synthesize distortion-free, high-resolution 360° panoramas.",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2506.21681" }
      ],
      bibtex: `@article{capuk2025tandit,
  title   = {TanDiT: Tangent-Plane Diffusion Transformer for High-Quality 360 Panorama Generation},
  author  = {Capuk, Hakan and Bond, Andrew and Kizil, M. Burak and Erdem, Erkut and Erdem, Aykut},
  journal = {arXiv preprint arXiv:2506.21681},
  year    = {2025}
}`,
      media: {
        type: "image",
        src: "assets/media/tandit-teaser.webp",
        alt: "TanDiT high-resolution 360-degree panorama generation examples"
      }
    },
    {
      id: "hypergan-clip-2024",
      title: "A Unified Framework for Domain Adaptation, Image Synthesis and Manipulation",
      authors: [
        "Abdul Basit Anees",
        "Canberk Baykal",
        "M. Burak Kizil",
        "Duygu Ceylan",
        "Erkut Erdem",
        "Aykut Erdem"
      ],
      venue: "SIGGRAPH Asia 2024",
      tldr: "Unifies domain adaptation, reference-guided synthesis, and text-driven image editing via CLIP-guided hypernetworks over pretrained GAN generators.",
      links: [
        { label: "Project", href: "https://cyberiada.github.io/HyperGAN-CLIP/" },
        { label: "arXiv", href: "https://arxiv.org/abs/2411.12832" },
        { label: "Code", href: "https://github.com/basitanees/HyperGAN-CLIP" }
      ],
      bibtex: `@inproceedings{anees2024hyperganclip,
  title     = {HyperGAN-CLIP: A Unified Framework for Domain Adaptation, Image Synthesis and Manipulation},
  author    = {Anees, Abdul Basit and Baykal, Canberk and Kizil, M. Burak and Ceylan, Duygu and Erdem, Erkut and Erdem, Aykut},
  booktitle = {SIGGRAPH Asia 2024 Conference Papers},
  year      = {2024}
}`,
      media: {
        type: "image",
        src: "assets/media/hypergan-teaser.webp",
        alt: "HyperGAN-CLIP examples across multi-domain adaptation, reference-guided synthesis, and text-guided manipulation"
      }
    }
  ],

  footer: {
    copyright: "© 2026 Burak Kizil",
    bridgeUrl: "https://cuebids.com/addFriend/EQ5KB3"
  }
};
