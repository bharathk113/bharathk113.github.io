// Single source of truth for Bharath Reddy K.'s portfolio data,
// publications fallback, and AI assistant local knowledge base.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Bharath Reddy K",
    shortName: "Bharath",
    role: "Scientist/Engineer — \"SE\"",
    organization: "National Remote Sensing Centre (ISRO)",
    location: "Hyderabad, India",
    email: "bharathkadapala@outlook.com",
    github: "https://github.com/bharathk113",
    linkedin: "https://www.linkedin.com/in/bharath-reddy-k",
    resumeUrl: "https://1drv.ms/b/s!AjDDjfn8gzmqqkYuxyKaf2sVNdc-",
    about:
      "Passionate and results-driven Data Scientist with proven expertise in machine learning, statistical analysis, remote sensing, image processing, and geospatial data science. Adept at building scalable solutions for real-world problems in water resources and environmental monitoring. Currently Scientist/Engineer — \"SE\" at NRSC (ISRO)."
  },

  experience: [
    {
      company: "National Remote Sensing Centre (ISRO)",
      shortName: "NRSC · ISRO",
      role: "Scientist/Engineer — \"SE\"",
      period: "July 2016 — Present",
      location: "Hyderabad, India",
      details: [
        "Built reliable drought monitoring models used operationally by government agencies.",
        "Designed open-source ETL pipelines and automated satellite data processing at scale.",
        "Developed ML models integrating multi-source satellite imagery (Optical & SAR) with field observations.",
        "Streamlined image processing workflows and data fusion pipelines for robust water-resource analytics."
      ]
    },
    {
      company: "Regional Remote Sensing Centre (ISRO)",
      shortName: "RRSC · ISRO",
      role: "Project Trainee",
      period: "Jan 2016 — May 2016",
      location: "Bengaluru, India",
      details: [
        "Applied object-based classification techniques to identify citrus orchards using Remote Sensing and GIS tools.",
        "Published and presented the work in the Journal of Geomatics."
      ]
    }
  ],

  projects: [
    {
      id: "sar-segformer",
      title: "SAR SegFormer",
      category: "ai",
      featured: true,
      sensor: "Sentinel-1 SAR · Transformer",
      description:
        "Deep learning semantic segmentation of Sentinel-1 Synthetic Aperture Radar imagery for all-weather water body detection using a SegFormer transformer architecture.",
      image: "assets/img/sar.png",
      link: "https://bharathk113.github.io/sar-segformer-portfolio/",
      cta: "View Portfolio",
      tags: ["PyTorch", "SegFormer", "Sentinel-1 SAR", "Deep Learning"]
    },
    {
      id: "tank-capacity-isrs",
      title: "Tank Capacity Estimation (ISRS 2026)",
      category: "hydrology",
      featured: true,
      sensor: "Pleiades-1A Stereo · UAV DSM",
      description:
        "Dry-bed digital surface modeling and elevation–area–capacity (EAC) curve estimation for irrigation tanks using 0.5 m VHR satellite stereo and UAV photogrammetry, validated against 4,286 echo-sounder points (R² = 0.943, RMSE = 0.455 m).",
      image: "assets/img/tank-capacity-dsm.webp",
      link: "https://bharathk113.github.io/tank-capacity-isrs/",
      cta: "View Study",
      tags: ["Pleiades-1A", "UAV DSM", "3D Lake Bed", "ISRS 2026"]
    },
    {
      id: "sri-explorer",
      title: "SRI Explorer",
      category: "hydrology",
      featured: true,
      sensor: "Grid-wise Runoff · Drought",
      description:
        "Standardized Runoff Index (SRI) web application using an innovative grid-wise statistical approach for regional hydrological drought monitoring.",
      image: "assets/img/sri.jpeg",
      link: "https://bharathk113.github.io/sri-webapp/",
      cta: "Launch App",
      tags: ["Hydrology", "Statistical Analysis", "Web App"]
    },
    {
      id: "sgwi-explorer",
      title: "SGWI Explorer",
      category: "hydrology",
      featured: true,
      sensor: "Groundwater · Small Samples",
      description:
        "Novel Standardized Groundwater Index (SGWI) approach to assess groundwater drought conditions reliably even with small observational sample sizes.",
      image: "assets/img/sgwi.jpeg",
      link: "https://bharathk113.github.io/sgwi-webapp/",
      cta: "Launch App",
      tags: ["Groundwater", "Statistical Analysis", "Geospatial"]
    },
    {
      id: "wbis",
      title: "Water Bodies Information System",
      category: "webgis",
      featured: false,
      sensor: "Optical + SAR · National",
      description:
        "Multi-satellite, multi-sensor surface water spread information system monitoring water bodies across India in near real-time using Sentinel-1/2, Resourcesat, and RISAT-1.",
      image: "assets/img/bhuvan-wbis.PNG",
      link: "https://bhuvan-wbis.nrsc.gov.in/",
      cta: "View Live",
      tags: ["GDAL", "Python", "PostGIS", "Bhuvan"]
    },
    {
      id: "hydas",
      title: "Hydrological Drought Assessment",
      category: "hydrology",
      featured: false,
      sensor: "Multi-source Indices · NHP",
      description:
        "National project characterizing spatiotemporal variability of hydrological drought with tailored drought indices combining satellite, model, and field data.",
      image: "assets/img/hydas.png",
      link: "https://bhuvan.nrsc.gov.in/nhp/#/webgis-drought/map",
      cta: "View Live",
      tags: ["SciPy", "Python", "PostGIS"]
    },
    {
      id: "ortho-mosaic",
      title: "Ortho-mosaic Generation",
      category: "webgis",
      featured: false,
      sensor: "2.5 m Seamless Base Layer",
      description:
        "2.5 m resolution seamless ortho-rectified image tile generation, pan sharpening, and blue-band synthesis powering the Bhuvan Indian Geoportal.",
      image: "assets/img/bhuvan-2d.PNG",
      link: "https://bhuvan.nrsc.gov.in/",
      cta: "View Live",
      tags: ["PCI Geomatica", "ERDAS", "Python"]
    },
    {
      id: "twris",
      title: "Telangana Water Resources Info",
      category: "webgis",
      featured: false,
      sensor: "D8 Flow · Geo-database",
      description:
        "Comprehensive state-wide water geo-database including lake-cascade detection and automated catchment delineation via the D8 flow-direction algorithm.",
      image: "assets/img/twris.PNG",
      link: "https://bhuvan-app1.nrsc.gov.in/twris/twris.php",
      cta: "View Live",
      tags: ["PostGIS", "PostgreSQL", "Python"]
    },
    {
      id: "uav-water",
      title: "UAV for Irrigation Tanks",
      category: "ai",
      featured: false,
      sensor: "UAV + Satellite Fusion",
      description:
        "Capacity estimation of minor irrigation tanks by generating Elevation–Area–Capacity curves from UAV imagery and fusing them with near real-time satellite water spread.",
      image: "assets/img/UAV.jpg",
      link: "https://link.springer.com/article/10.1007/s12524-020-01164-x",
      cta: "Read Paper",
      tags: ["UAV", "Photogrammetry", "Remote Sensing"]
    },
    {
      id: "accuracy-evaluator",
      title: "Geometric Accuracy Evaluator",
      category: "ai",
      featured: false,
      sensor: "Fourier Phase Correlation",
      description:
        "Automated quality-control tool evaluating geometric accuracy of orthorectified imagery using Log-Polar Fourier phase correlation and normalized cross-correlation.",
      image: "assets/img/accuracy-ortho.jpg",
      link: null,
      cta: null,
      tags: ["Image Processing", "FFT", "Python"]
    }
  ],

  tools: [
    {
      id: "data-capture",
      title: "Data Capture",
      kind: "Field GIS · Web App",
      description:
        "Offline-first Ground Truth (GT) field collection tool with custom campaign schemas, GPS/polygon mapping, and cloud sync.",
      image: "assets/img/data-capture.png",
      link: "https://bharathk113.github.io/data-capture/",
      cta: "Launch App",
      tags: ["Offline-First", "GIS", "Cloud Sync"]
    },
    {
      id: "draftgen",
      title: "DraftGen",
      kind: "Python CLI · LLM Tooling",
      description:
        "Turns source documents into structured PowerPoint presentations and Word reports using LLMs, multimodal extraction, and interactive drafting.",
      image: null,
      link: "https://github.com/bharathk113/DraftGen",
      cta: "View Repo",
      tags: ["Python CLI", "LLMs", "Multimodal"]
    }
  ],

  games: [
    {
      id: "tappy-bird",
      title: "Tappy Bird",
      code: "ARCADE · 01",
      description:
        "Browser arcade game inspired by Flappy Bird with global leaderboards and Google Sign-In.",
      link: "https://bharathk113.github.io/tappy-bird/",
      icon: "gamepad"
    },
    {
      id: "guess-the-word",
      title: "Guess the Word",
      code: "WORD · 02",
      description:
        "Interactive vocabulary puzzle featuring daily challenges and detailed play statistics.",
      link: "https://bharathk113.github.io/guess-the-word/",
      icon: "type"
    },
    {
      id: "indian-bingo",
      title: "Indian Bingo",
      code: "BOARD · 03",
      description:
        "Classic multiplayer-friendly Indian Bingo reimagined for quick browser sessions.",
      link: "https://bharathk113.github.io/IndianBingo/",
      icon: "grid"
    },
    {
      id: "sodaswap",
      title: "Sodaswap",
      code: "PUZZLE · 04",
      description:
        "Quick-play browser swap puzzle built for snappy interactions and crisp visual feedback.",
      link: "https://bharathk113.github.io/sodaswap/",
      icon: "swap"
    }
  ],

  skills: [
    {
      group: "Languages & Databases",
      items: [
        { name: "Python", note: "Primary" },
        { name: "PostgreSQL", note: "Spatial DB" },
        { name: "PostGIS", note: "Queries & ETL" },
        { name: "C", note: "Systems" },
        { name: "MATLAB", note: "Modeling" }
      ]
    },
    {
      group: "ML & Scientific Computing",
      items: [
        { name: "PyTorch", note: "Deep Learning" },
        { name: "NumPy", note: "Arrays" },
        { name: "SciPy", note: "Statistics" },
        { name: "scikit-learn", note: "Classical ML" },
        { name: "OpenCV", note: "Vision" },
        { name: "Numba", note: "JIT Speed" },
        { name: "Matplotlib", note: "Plotting" }
      ]
    },
    {
      group: "Geospatial & Earth Obs",
      items: [
        { name: "GDAL / OGR", note: "Raster & Vector" },
        { name: "QGIS", note: "Open GIS" },
        { name: "ArcGIS", note: "Enterprise GIS" },
        { name: "ERDAS Imagine", note: "RS Suite" },
        { name: "PCI Geomatica", note: "Ortho / GXL" },
        { name: "eCognition", note: "OBIA" },
        { name: "Orfeo Toolbox", note: "SAR & Optical" }
      ]
    },
    {
      group: "Publishing & Workflow",
      items: [
        { name: "LaTeX", note: "Papers" },
        { name: "Beamer", note: "Talks" },
        { name: "Git & GitHub", note: "CI / Pages" },
        { name: "WebGIS", note: "Interactive Maps" }
      ]
    }
  ],

  education: [
    {
      school: "BITS Pilani",
      location: "Hyderabad, India",
      degree: "M.Tech in Data Science & Engineering",
      courses: "Machine Learning, Natural Language Processing, Deep Learning, Big Data Systems"
    },
    {
      school: "IIST",
      fullName: "Indian Institute of Space Science and Technology",
      location: "Thiruvananthapuram, India",
      degree: "B.Tech in Physical Sciences",
      courses: "Remote Sensing, Geographic Information Systems, Digital Image Processing, Atmospheric Sciences"
    }
  ],

  achievements: [
    {
      title: "Student Merit Scholarship",
      year: "8 Semesters",
      description:
        "Awarded by the Department of Space, Government of India — selected among 120 out of 150,000 applicants."
    },
    {
      title: "National Water Mission Award",
      year: "2019",
      description:
        "2nd Prize for \"Comprehensive Water Data Base in Public Domain\" (Telangana Water Resources Information System)."
    },
    {
      title: "Brilliant & Outstanding Ratings",
      year: "2016 — 2024",
      description:
        "Rated \"Brilliant\" (10/10) in 2020, 2021, 2022, & 2024 and \"Outstanding\" (9/10) in 2016–2019 & 2023."
    }
  ],

  // Verified static publications used both immediately as a fallback if the
  // Google Scholar Cloud Function is unavailable and by the AI assistant.
  publications: [
    {
      title: "Capacity Estimation of Irrigation Tanks Using Geospatial Data.",
      authors: "Bharath Kumar Reddy Kadapala, Abdul Hakeem K., Simhadri Rao B.",
      journal: "J Indian Soc Remote Sens (December 2026)",
      year: "2026",
      type: "Journal",
      link: "https://doi.org/10.1007/s12524-026-02613-9",
      citations: 0
    },
    {
      title: "Capacity estimation of irrigation tanks through remote sensing from UAV platform.",
      authors: "Bharath, K., Hakeem, K.A., Raghavendra, K. et al.",
      journal: "J Indian Soc Remote Sens 48, 1403–1411",
      year: "2020",
      type: "Journal",
      link: "https://doi.org/10.1007/s12524-020-01164-x",
      citations: 0
    },
    {
      title: "Accuracy Assessment and Normalisation of Water Spread Area Estimate from Multi-sensor Satellite Data.",
      authors: "Kompella, S., Bharath, K., Abdul Hakeem, K. et al.",
      journal: "J Indian Soc Remote Sens 48, 1601–1611",
      year: "2020",
      type: "Journal",
      link: "https://doi.org/10.1007/s12524-020-01185-6",
      citations: 0
    },
    {
      title: "Region Growing based Automatic Localized Adaptive Thresholding Algorithm for Water Extraction.",
      authors: "Bharath, K. et al.",
      journal: "Internal Report: Algorithm Theoretical Basis Document",
      year: "2020",
      type: "Report",
      link: null,
      citations: 0
    },
    {
      title: "Standardized Runoff Index Product for Hydrological Drought Assessment.",
      authors: "Bharath, K. et al.",
      journal: "Internal Report: Algorithm Theoretical Basis Document",
      year: "2020",
      type: "Report",
      link: null,
      citations: 0
    },
    {
      title: "Standardised Groundwater Index for Hydrological Drought Assessment.",
      authors: "Bharath, K. et al.",
      journal: "Internal Report: Algorithm Theoretical Basis Document",
      year: "2019",
      type: "Report",
      link: null,
      citations: 0
    },
    {
      title: "Retrieval of Land Cover Management Practices Information for SWAT Model at a National scale.",
      authors: "Bharath, K. et al.",
      journal: "SWAT Conference, Vienna",
      year: "2019",
      type: "Conference",
      link: "https://swat.tamu.edu/media/116376/book-of-abstracts-20190814.pdf",
      citations: 0
    },
    {
      title: "Object based classification techniques for citrus orchards.",
      authors: "Kadapala Bharath Kumar Reddy, J. Mohammed Ahamed, R. Hebbara, Uday Raj, Rama Rao",
      journal: "Journal of Geomatics Vol 10 No. 1",
      year: "2016",
      type: "Journal",
      link: "https://isgindia.org/JOG/abstracts/APR-2016/pap011.pdf",
      citations: 0
    }
  ]
};

// Backwards-compatible alias for any script expecting MY_CONTEXT
const MY_CONTEXT = window.PORTFOLIO_DATA;
