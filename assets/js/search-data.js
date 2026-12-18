// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "Visual walkthroughs of core research directions, animations, an interactive simulator, and hardware validations.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "Publications and manuscripts in preparation organized by research direction.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-awarded-the-chancellor-s-fellowship-at-the-university-of-california-santa-cruz",
          title: 'Awarded the Chancellor’s Fellowship at the University of California, Santa Cruz.',
          description: "",
          section: "News",},{id: "news-our-paper-multihyrl-robust-hybrid-rl-for-obstacle-avoidance-against-adversarial-attacks-on-the-observation-space-with-z-i-bell-p-ganesh-and-r-g-sanfelice-was-accepted-to-rlc-2024-rlj-vol-4-it-extends-hysteresis-based-switching-to-cluttered-2d-multi-obstacle-environments-from-local-occupancy-observations-read-the-article-or-pdf",
          title: 'Our paper MultiHyRL: Robust Hybrid RL for Obstacle Avoidance against Adversarial Attacks on...',
          description: "",
          section: "News",},{id: "news-our-paper-a-timer-based-hybrid-supervisor-for-robust-chatter-free-policy-switching-was-accepted-to-rlc-2025-rlj-vol-6-it-uses-short-horizon-state-predictions-to-set-an-adaptive-minimum-dwell-time-preventing-chattering-across-competing-policies-under-measurement-noise-read-the-article-or-pdf",
          title: 'Our paper A Timer-Based Hybrid Supervisor for Robust, Chatter-Free Policy Switching was accepted...',
          description: "",
          section: "News",},{id: "news-advanced-to-ph-d-candidacy-in-the-department-of-electrical-and-computer-engineering-at-uc-santa-cruz",
          title: 'Advanced to Ph.D. Candidacy in the Department of Electrical and Computer Engineering at...',
          description: "",
          section: "News",},{id: "news-our-paper-intrinsic-closed-loop-practical-asymptotic-stability-in-discrete-time-reinforcement-learning-was-accepted-to-rlc-2026-we-prove-that-the-unmodified-discounted-rl-objective-intrinsically-guarantees-practical-asymptotic-stability-for-deterministic-continuous-control-tasks-read-the-interactive-article-or-pdf",
          title: 'Our paper Intrinsic Closed-Loop Practical Asymptotic Stability in Discrete-Time Reinforcement Learning was accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-an-experimentally-validated-hybrid-control-strategy-for-robust-contact-detection-and-force-regulation-first-author-m-sc-student-india-spott-mentored-by-jan-de-priester-was-accepted-to-ieee-ccta-2026-it-presents-a-classical-non-rl-two-level-hybrid-hysteresis-controller-for-chatter-free-contact-force-regulation-on-a-6-dof-elfin-e03-arm-and-onrobot-rg2-ft-gripper-view-on-publications",
          title: 'Our paper An Experimentally Validated Hybrid Control Strategy for Robust Contact Detection and...',
          description: "",
          section: "News",},{id: "news-completed-collaborative-indoor-motion-capture-quadrotor-flights-with-afrl-partners-co-authors-j-lullo-k-volle-and-p-ganesh-for-l-multihyrl-on-a-modalai-sentinel-uav-with-virtual-obstacles-achieving-18-18-collision-free-flights-vs-11-18-for-ppo-and-5-5-chatter-free-attitude-runs-vs-2-5-for-ppo-read-the-research-overview",
          title: 'Completed collaborative indoor motion-capture quadrotor flights with AFRL partners (co-authors J. Lullo, K....',
          description: "",
          section: "News",},{id: "projects-intrinsic-practical-stability-in-discrete-time-rl",
          title: 'Intrinsic Practical Stability in Discrete-Time RL',
          description: "Proving That Unmodified Discounted Reinforcement Learning Guarantees Closed-Loop Practical Asymptotic Stability",
          section: "Projects",handler: () => {
              window.location.href = "/projects/intrinsic_stability_rl/";
            },},{id: "projects-hysteresis-based-reinforcement-learning-for-chatter-free-control",
          title: 'Hysteresis-Based Reinforcement Learning for Chatter-Free Control',
          description: "Eliminating Decision-Boundary Chattering Under Bounded Observation Perturbations via Overlapping Spatial Partitions (HyRL, MultiHyRL, and L-MultiHyRL)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/l_multihyrl_3d_avoidance/";
            },},{id: "projects-timer-based-hybrid-supervisor-for-robust-policy-switching",
          title: 'Timer-Based Hybrid Supervisor for Robust Policy Switching',
          description: "Adaptive Dwell-Time Supervision for Robust, Chatter-Free Multi-Policy Reinforcement Learning Control (RLC 2025)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/timer_based_hybrid_supervisor/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%61%64%65%70%72%69%65@%75%63%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jpriester", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jandepriester", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=2xwOi_IAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
