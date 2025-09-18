// JEE/NEET Syllabus Data Structure
const syllabusData = {
  jee: {
    name: "JEE (Main & Advanced)",
    description: "Joint Entrance Examination for Engineering",
    subjects: {
      physics: {
        name: "Physics",
        topics: [
          {
            name: "Units and Measurements",
            subtopics: [
              "Units for measurement",
              "System of units (SI units)",
              "Fundamental and derived units",
              "Accuracy and precision of measuring instruments",
              "Errors in measurement"
            ]
          },
          {
            name: "Mechanics",
            subtopics: [
              "Kinematics",
              "Laws of motion",
              "Work, energy and power",
              "Rotational motion",
              "Gravitation",
              "Properties of solids and liquids"
            ]
          },
          {
            name: "Thermodynamics",
            subtopics: [
              "Thermal equilibrium",
              "Zeroth law of thermodynamics",
              "Heat, work and internal energy",
              "First law of thermodynamics",
              "Second law of thermodynamics",
              " Carnot engine and its efficiency"
            ]
          },
          {
            name: "Oscillations and Waves",
            subtopics: [
              "Periodic motion",
              "Simple harmonic motion",
              "Wave motion",
              "Speed of a wave",
              "Displacement relation for a progressive wave"
            ]
          },
          {
            name: "Electrostatics",
            subtopics: [
              "Electric charges",
              "Coulomb's law",
              "Electric field",
              "Electric dipole",
              "Gauss's theorem",
              "Electric potential"
            ]
          },
          {
            name: "Current Electricity",
            subtopics: [
              "Electric current",
              "Drift velocity",
              "Ohm's law",
              "Electrical resistance",
              "Resistances of different materials",
              "Colour code for resistors"
            ]
          },
          {
            name: "Magnetic Effects of Current and Magnetism",
            subtopics: [
              "Biot - Savart law",
              "Ampere's law",
              "Magnetic field due to a current element",
              "Force on a moving charge",
              "Cyclotron"
            ]
          },
          {
            name: "Electromagnetic Induction and Alternating Currents",
            subtopics: [
              "Electromagnetic induction",
              "Faraday's law",
              "Lenz's law",
              "Eddy currents",
              "Self and mutual inductance"
            ]
          },
          {
            name: "Electromagnetic Waves",
            subtopics: [
              "Displacement current",
              "Electromagnetic waves and their characteristics",
              "Transverse nature of electromagnetic waves",
              "Applications of electromagnetic waves"
            ]
          },
          {
            name: "Optics",
            subtopics: [
              "Reflection and refraction of light",
              "Mirror formula",
              "Lens formula",
              "Magnification",
              "Power of a lens"
            ]
          },
          {
            name: "Dual Nature of Matter and Radiation",
            subtopics: [
              "Photoelectric effect",
              "Hertz and Lenard's observations",
              "Einstein's photoelectric equation",
              "de-Broglie wavelength"
            ]
          },
          {
            name: "Atoms and Nuclei",
            subtopics: [
              "Alpha-particle scattering experiment",
              "Bohr model",
              "Energy levels",
              "Hydrogen spectrum",
              "Composition and size of nucleus"
            ]
          },
          {
            name: "Electronic Devices",
            subtopics: [
              "Semiconductors",
              "Diode as a rectifier",
              "LED, photodiode, solar cell",
              "Zener diode",
              "Logic gates"
            ]
          },
          {
            name: "Communication Systems",
            subtopics: [
              "Propagation of electromagnetic waves",
              "Bandwidth of signals",
              "Bandwidth of transmission medium",
              "Basic elements of communication system"
            ]
          },
          {
            name: "Experimental Skills",
            subtopics: [
              "Familiarity with basic approaches and observations of experiments",
              "Use of vernier callipers and screw gauge",
              "Determination of focal length of concave mirror and convex lens"
            ]
          }
        ]
      },
      chemistry: {
        name: "Chemistry",
        topics: [
          {
            name: "Some Basic Concepts in Chemistry",
            subtopics: [
              "Matter and its nature",
              "Dalton's atomic theory",
              "Concept of atom, molecule, element and compound",
              "Physical quantities and their measurements"
            ]
          },
          {
            name: "States of Matter",
            subtopics: [
              "Gaseous state",
              "Liquid state",
              "Solid state"
            ]
          },
          {
            name: "Atomic Structure",
            subtopics: [
              "Discovery of sub-atomic particles",
              "Thomson and Rutherford atomic models",
              "Bohr model of hydrogen atom",
              "Quantum mechanics"
            ]
          },
          {
            name: "Chemical Bonding and Molecular Structure",
            subtopics: [
              "Kossel-Lewis approach to chemical bond",
              "Ionic bond",
              "Covalent bond",
              "Coordinate bond"
            ]
          },
          {
            name: "Chemical Thermodynamics",
            subtopics: [
              "Fundamentals of thermodynamics",
              "System and surroundings",
              "Extensive and intensive properties",
              "Laws of thermodynamics"
            ]
          },
          {
            name: "Solutions",
            subtopics: [
              "Different methods for expressing concentration of solution",
              "Solubility of gases in liquids",
              "Solid solutions",
              "Colligative properties"
            ]
          },
          {
            name: "Equilibrium",
            subtopics: [
              "Meaning of equilibrium",
              "Law of mass action",
              "Le Chatelier's principle",
              "Ionic equilibrium"
            ]
          },
          {
            name: "Redox Reactions and Electrochemistry",
            subtopics: [
              "Electronic concepts of oxidation and reduction",
              "Redox reactions",
              "Electrolytic and metallic conduction",
              "Conductance"
            ]
          },
          {
            name: "Chemical Kinetics",
            subtopics: [
              "Rate of a chemical reaction",
              "Factors affecting the rate of reactions",
              "Order and molecularity of a reaction",
              "Rate law"
            ]
          },
          {
            name: "Surface Chemistry",
            subtopics: [
              "Adsorption",
              "Catalysis",
              "Colloidal state"
            ]
          },
          {
            name: "Classification of Elements and Periodicity in Properties",
            subtopics: [
              "Modern periodic law",
              "Classification of elements",
              "Periodic trends in properties"
            ]
          },
          {
            name: "General Principles and Processes of Isolation of Metals",
            subtopics: [
              "Modes of occurrence of elements",
              "Metals",
              "Ores and minerals",
              "Steps in extraction of metals"
            ]
          },
          {
            name: "Hydrogen",
            subtopics: [
              "Position of hydrogen in periodic table",
              "Isotopes",
              "Preparation and properties of hydrogen",
              "Hydrides"
            ]
          },
          {
            name: "s-Block Elements",
            subtopics: [
              "Group 1 and 2 Elements",
              "Electronic configuration",
              "Trends in properties",
              "Anomalous properties of first element of each group"
            ]
          },
          {
            name: "p-Block Elements",
            subtopics: [
              "Group 13 to Group 18 Elements",
              "Electronic configuration",
              "Trends in properties",
              "Anomalous properties of first element of each group"
            ]
          },
          {
            name: "d and f Block Elements",
            subtopics: [
              "Transition Elements",
              "Inner transition elements",
              "Lanthanides",
              "Actinides"
            ]
          },
          {
            name: "Co-ordination Compounds",
            subtopics: [
              "Introduction to co-ordination compounds",
              "Werner's theory",
              "Ligands",
              "Co-ordination number"
            ]
          },
          {
            name: "Environmental Chemistry",
            subtopics: [
              "Atmospheric pollution",
              "Water pollution",
              "Soil pollution",
              "Stratospheric pollution"
            ]
          },
          {
            name: "Purification and Characterisation of Organic Compounds",
            subtopics: [
              "Purification methods",
              "Qualitative analysis",
              "Quantitative analysis",
              "Calculations of empirical formula and molecular formula"
            ]
          },
          {
            name: "Some Basic Principles of Organic Chemistry",
            subtopics: [
              "Tetravalency of carbon",
              "Shapes of simple molecules",
              "Hybridization",
              "Resonance"
            ]
          },
          {
            name: "Hydrocarbons",
            subtopics: [
              "Classification",
              "Alkanes",
              "Alkenes",
              "Alkynes",
              "Aromatic hydrocarbons"
            ]
          },
          {
            name: "Organic Compounds Containing Halogens",
            subtopics: [
              "General methods of preparation",
              "Properties",
              "Uses of alkyl halides",
              "Polyhalogen compounds"
            ]
          },
          {
            name: "Organic Compounds Containing Oxygen",
            subtopics: [
              "Alcohols",
              "Phenols",
              "Ethers",
              "Aldehydes and Ketones"
            ]
          },
          {
            name: "Organic Compounds Containing Nitrogen",
            subtopics: [
              "Nitroalkanes",
              "Amines",
              "Diazonium salts",
              "Cyanides and isocyanides"
            ]
          },
          {
            name: "Polymers",
            subtopics: [
              "General introduction",
              "Classification of polymers",
              "Addition and condensation polymerization",
              "Natural and synthetic rubber"
            ]
          },
          {
            name: "Biomolecules",
            subtopics: [
              "Carbohydrates",
              "Proteins",
              "Vitamins",
              "Nucleic acids"
            ]
          },
          {
            name: "Chemistry in Everyday Life",
            subtopics: [
              "Chemicals in medicines",
              "Chemicals in food",
              "Cleansing agents"
            ]
          },
          {
            name: "Principles Related to Practical Chemistry",
            subtopics: [
              "Detection of extra elements in organic compounds",
              "Detection of functional groups",
              "Chemistry involved in experiments"
            ]
          }
        ]
      },
      mathematics: {
        name: "Mathematics",
        topics: [
          {
            name: "Sets, Relations and Functions",
            subtopics: [
              "Sets and their representation",
              "Union, intersection and complement of sets",
              "Power set",
              "Relation and types of relations"
            ]
          },
          {
            name: "Complex Numbers and Quadratic Equations",
            subtopics: [
              "Complex numbers as ordered pairs of reals",
              "Representation of complex numbers in the form a+ib",
              "Argand diagram",
              "Quadratic equations in real and complex number system"
            ]
          },
          {
            name: "Matrices and Determinants",
            subtopics: [
              "Matrices, algebra of matrices",
              "Types of matrices",
              "Determinants and matrices of order two and three",
              "Properties of determinants"
            ]
          },
          {
            name: "Permutations and Combinations",
            subtopics: [
              "Fundamental principle of counting",
              "Permutation as arrangement",
              "Combination as selection",
              "Simple applications"
            ]
          },
          {
            name: "Mathematical Induction",
            subtopics: [
              "Principle of Mathematical Induction",
              "Simple applications"
            ]
          },
          {
            name: "Binomial Theorem and its Simple Applications",
            subtopics: [
              "Binomial theorem for a positive integral index",
              "General term and middle term",
              "Properties of Binomial coefficients"
            ]
          },
          {
            name: "Sequences and Series",
            subtopics: [
              "Arithmetic and Geometric progressions",
              "Insertion of arithmetic and geometric means",
              "Relation between A.M. and G.M."
            ]
          },
          {
            name: "Limit, Continuity and Differentiability",
            subtopics: [
              "Real valued functions",
              "Limit and continuity of functions",
              "Differentiation of sum, difference, product and quotient of two functions"
            ]
          },
          {
            name: "Integral Calculus",
            subtopics: [
              "Integral as an anti - derivative",
              "Fundamental integrals involving algebraic, trigonometric, exponential and logarithmic functions",
              "Evaluation of simple integrals"
            ]
          },
          {
            name: "Differential Equations",
            subtopics: [
              "Ordinary differential equations",
              "Formation of differential equations",
              "Solution of differential equations by method of separation of variables"
            ]
          },
          {
            name: "Coordinate Geometry",
            subtopics: [
              "Cartesian system of rectangular coordinates",
              "Distance formula, section formula",
              "Locus and its equation",
              "Translation of axes"
            ]
          },
          {
            name: "Three Dimensional Geometry",
            subtopics: [
              "Coordinates of a point in space",
              "Distance between two points",
              "Section formula",
              "Direction ratios and direction cosines"
            ]
          },
          {
            name: "Vector Algebra",
            subtopics: [
              "Vectors and scalars",
              "Addition of vectors",
              "Components of a vector",
              "Scalar and vector products"
            ]
          },
          {
            name: "Statistics and Probability",
            subtopics: [
              "Measures of dispersion",
              "Calculation of mean, median, mode of grouped and ungrouped data",
              "Probability"
            ]
          },
          {
            name: "Trigonometry",
            subtopics: [
              "Trigonometrical identities and equations",
              "Trigonometrical functions",
              "Inverse trigonometrical functions",
              "Heights and Distances"
            ]
          },
          {
            name: "Mathematical Reasoning",
            subtopics: [
              "Statements, logical operations",
              "Understanding of tautology, contradiction, converse and contrapositive"
            ]
          }
        ]
      }
    }
  },
  neet: {
    name: "NEET (UG)",
    description: "National Eligibility cum Entrance Test for Medical",
    subjects: {
      physics: {
        name: "Physics",
        topics: [
          {
            name: "Physical World and Measurement",
            subtopics: [
              "Physics: scope and excitement",
              "Nature of physical laws",
              "Need for measurement",
              "Units of measurement",
              "Errors in measurement"
            ]
          },
          {
            name: "Kinematics",
            subtopics: [
              "Frame of reference",
              "Motion in a straight line",
              "Position-time graph",
              "Speed and velocity",
              "Uniform and non-uniform motion"
            ]
          },
          {
            name: "Laws of Motion",
            subtopics: [
              "Intuitive concept of force",
              "Inertia",
              "Newton's first law of motion",
              "Momentum",
              "Newton's second law of motion"
            ]
          },
          {
            name: "Work, Energy and Power",
            subtopics: [
              "Work done by a constant force and a variable force",
              "Kinetic energy",
              "Work-energy theorem",
              "Power",
              "Notion of potential energy"
            ]
          },
          {
            name: "Motion of System of Particles and Rigid Body",
            subtopics: [
              "Centre of mass of a two-particle system",
              "Momentum conservation",
              "Centre of mass of a rigid body",
              "Vector product of vectors"
            ]
          },
          {
            name: "Gravitation",
            subtopics: [
              "Kepler's laws of planetary motion",
              "Universal law of gravitation",
              "Acceleration due to gravity",
              "Gravitational potential energy",
              "Escape velocity"
            ]
          },
          {
            name: "Properties of Bulk Matter",
            subtopics: [
              "Elastic behaviour, Stress-strain relationship",
              "Hooke's law",
              "Young's modulus",
              "Pressure due to a fluid column",
              "Viscosity"
            ]
          },
          {
            name: "Thermodynamics",
            subtopics: [
              "Thermal equilibrium and definition of temperature",
              "Heat, work and internal energy",
              "First law of thermodynamics",
              "Second law of thermodynamics",
              "Reversible and irreversible processes"
            ]
          },
          {
            name: "Behaviour of Perfect Gas and Kinetic Theory",
            subtopics: [
              "Equation of state of a perfect gas",
              "Work done on compressing a gas",
              "Kinetic theory of gases",
              "Concept of pressure"
            ]
          },
          {
            name: "Oscillations and Waves",
            subtopics: [
              "Periodic motion",
              "Simple harmonic motion",
              "Simple pendulum",
              "Free, forced and damped oscillations",
              "Wave motion"
            ]
          },
          {
            name: "Electrostatics",
            subtopics: [
              "Electric charges",
              "Conservation of charge",
              "Coulomb's law-force between two point charges",
              "Forces between multiple charges",
              "Electric field"
            ]
          },
          {
            name: "Current Electricity",
            subtopics: [
              "Electric current",
              "Flow of electric charges in a metallic conductor",
              "Drift velocity and mobility",
              "Ohm's law",
              "Electrical resistance"
            ]
          },
          {
            name: "Magnetic Effects of Current and Magnetism",
            subtopics: [
              "Concept of magnetic field",
              "Oersted's experiment",
              "Biot - Savart law",
              "Ampere's law",
              "Force on a moving charge"
            ]
          },
          {
            name: "Electromagnetic Induction and Alternating Currents",
            subtopics: [
              "Electromagnetic induction",
              "Faraday's laws",
              "Lenz's law",
              "Eddy currents",
              "Self and mutual inductance"
            ]
          },
          {
            name: "Electromagnetic Waves",
            subtopics: [
              "Electromagnetic waves and their characteristics",
              "Transverse nature of electromagnetic waves",
              "Electromagnetic spectrum",
              "Applications of electromagnetic waves"
            ]
          },
          {
            name: "Optics",
            subtopics: [
              "Reflection of light",
              "Spherical mirrors",
              "Mirror formula",
              "Refraction of light",
              "Total internal reflection"
            ]
          },
          {
            name: "Dual Nature of Matter and Radiation",
            subtopics: [
              "Photoelectric effect",
              "Hertz and Lenard's observations",
              "Einstein's photoelectric equation",
              "de-Broglie wavelength"
            ]
          },
          {
            name: "Atoms and Nuclei",
            subtopics: [
              "Alpha-particle scattering experiment",
              "Rutherford's model of atom",
              "Bohr model",
              "Energy levels",
              "Hydrogen spectrum"
            ]
          },
          {
            name: "Electronic Devices",
            subtopics: [
              "Energy bands in solids",
              "Semiconductors",
              "Diode as a rectifier",
              "Special purpose p-n junction diodes",
              "Logic gates"
            ]
          }
        ]
      },
      chemistry: {
        name: "Chemistry",
        topics: [
          {
            name: "Some Basic Concepts of Chemistry",
            subtopics: [
              "General Introduction: Importance and scope of chemistry",
              "Nature of matter",
              "Laws of chemical combination",
              "Dalton's atomic theory",
              "Concept of elements, atoms and molecules"
            ]
          },
          {
            name: "Structure of Atom",
            subtopics: [
              "Discovery of electron, proton and neutron",
              "Atomic number, isotopes and isobars",
              "Thomson's model and its limitations",
              "Rutherford's model and its limitations",
              "Bohr's model and its limitations"
            ]
          },
          {
            name: "Classification of Elements and Periodicity in Properties",
            subtopics: [
              "Significance of classification",
              "Brief history of the development of periodic table",
              "Modern periodic law and the present form of the periodic table",
              "Periodic trends in properties of elements"
            ]
          },
          {
            name: "Chemical Bonding and Molecular Structure",
            subtopics: [
              "Valence electrons, ionic bonds",
              "Covalent bonds",
              "Bond parameters",
              "Lewis structure",
              "Polar character of covalent bond"
            ]
          },
          {
            name: "States of Matter: Gases and Liquids",
            subtopics: [
              "Three states of matter",
              "Intermolecular interactions",
              "Types of bonding",
              "Role of gas laws in elucidating the concept of the molecule",
              "Kinetic energy of molecules"
            ]
          },
          {
            name: "Chemical Thermodynamics",
            subtopics: [
              "Concepts of System and types of systems",
              "Surroundings",
              "Work, heat, energy",
              "Extensive and intensive properties",
              "State functions"
            ]
          },
          {
            name: "Equilibrium",
            subtopics: [
              "Equilibrium in physical and chemical processes",
              "Dynamic nature of equilibrium",
              "Law of mass action",
              "Equilibrium constant",
              "Factors affecting equilibrium"
            ]
          },
          {
            name: "Redox Reactions",
            subtopics: [
              "Concept of oxidation and reduction",
              "Redox reactions",
              "Oxidation number",
              "Balancing redox reactions"
            ]
          },
          {
            name: "Hydrogen",
            subtopics: [
              "Position of hydrogen in periodic table",
              "Isotopes, preparation, properties and uses of hydrogen",
              "Hydrides-ionic, covalent and interstitial",
              "Physical and chemical properties of water"
            ]
          },
          {
            name: "s-Block Elements",
            subtopics: [
              "Preparation and properties of some important compounds",
              "Sodium carbonate and sodium hydroxide",
              "Industrial use of lime and limestone",
              "Biological importance of Na, K, Mg and Ca"
            ]
          },
          {
            name: "Some p-Block Elements",
            subtopics: [
              "General Introduction to p-Block Elements",
              "Group 13 Elements",
              "Group 14 Elements"
            ]
          },
          {
            name: "Organic Chemistry-Some Basic Principles and Techniques",
            subtopics: [
              "General introduction",
              "Methods of purification",
              "Qualitative analysis",
              "Quantitative analysis",
              "Classification and nomenclature of organic compounds"
            ]
          },
          {
            name: "Hydrocarbons",
            subtopics: [
              "Classification of Hydrocarbons",
              "Alkanes",
              "Alkenes",
              "Alkynes",
              "Aromatic hydrocarbons"
            ]
          },
          {
            name: "Environmental Chemistry",
            subtopics: [
              "Environmental pollution",
              "Atmospheric pollution",
              "Water pollution",
              "Soil pollution",
              "Industrial waste"
            ]
          },
          {
            name: "Solid State",
            subtopics: [
              "Classification of solids based on different binding forces",
              "Crystalline and amorphous solids",
              "Unit cell in two dimensional and three dimensional lattices",
              "Packing in solids"
            ]
          },
          {
            name: "Solutions",
            subtopics: [
              "Types of solutions",
              "Expression of concentration of solutions",
              "Solubility of a gas in a liquid",
              "Henry's law",
              "Colligative properties"
            ]
          },
          {
            name: "Electrochemistry",
            subtopics: [
              "Redox reactions",
              "Electrode and cell potentials",
              "Standard electrode potential",
              "Nernst equation and its application",
              "Relation between Gibbs energy change and EMF of a cell"
            ]
          },
          {
            name: "Chemical Kinetics",
            subtopics: [
              "Rate of a reaction",
              "Factors affecting rates of reaction",
              "Order and molecularity of a reaction",
              "Rate law and specific rate constant",
              "Integrated rate equations"
            ]
          },
          {
            name: "Surface Chemistry",
            subtopics: [
              "Adsorption",
              "Catalysis: homogenous and heterogeneous",
              "Activity and selectivity of solid catalysts",
              "Enzyme catalysis",
              "Colloidal state"
            ]
          },
          {
            name: "General Principles and Processes of Isolation of Elements",
            subtopics: [
              "Principles and methods of extraction",
              "Concentration",
              "Oxidation, reduction electrolysis method",
              "Thermodynamic and electrochemical principles of metallurgy"
            ]
          },
          {
            name: "p-Block Elements",
            subtopics: [
              "Group 15 Elements",
              "Group 16 Elements",
              "Group 17 Elements",
              "Group 18 Elements"
            ]
          },
          {
            name: "d and f Block Elements",
            subtopics: [
              "General introduction",
              "Electronic configuration",
              "Occurrence and characteristics of transition metals",
              "General properties of the transition metals",
              "Lanthanoids and actinoids"
            ]
          },
          {
            name: "Coordination Compounds",
            subtopics: [
              "Coordination compounds",
              "Werner's theory",
              "Definitions of some important terms",
              "Nomenclature of coordination compounds",
              "Structure of coordination compounds"
            ]
          },
          {
            name: "Haloalkanes and Haloarenes",
            subtopics: [
              "Classification and nomenclature",
              "Nature of C-X bond",
              "Physical and chemical properties",
              "Mechanism of substitution reactions"
            ]
          },
          {
            name: "Alcohols, Phenols and Ethers",
            subtopics: [
              "Alcohols",
              "Phenols",
              "Ethers"
            ]
          },
          {
            name: "Aldehydes, Ketones and Carboxylic Acids",
            subtopics: [
              "Aldehydes and Ketones",
              "Carboxylic Acids"
            ]
          },
          {
            name: "Organic Compounds Containing Nitrogen",
            subtopics: [
              "Amines",
              "Diazonium salts",
              "Cyanides and isocyanides"
            ]
          },
          {
            name: "Biomolecules",
            subtopics: [
              "Carbohydrates",
              "Proteins",
              "Enzymes",
              "Vitamins",
              "Nucleic acids"
            ]
          },
          {
            name: "Polymers",
            subtopics: [
              "Classification",
              "Natural and synthetic polymers",
              "Methods of polymerization",
              "Biodegradable polymers"
            ]
          },
          {
            name: "Chemistry in Everyday Life",
            subtopics: [
              "Drugs and their classification",
              "Drug-enzyme interaction",
              "Therapeutic action of different classes of drugs",
              "Chemicals in food",
              "Cleansing agents"
            ]
          }
        ]
      },
      biology: {
        name: "Biology",
        topics: [
          {
            name: "Diversity in Living World",
            subtopics: [
              "What is living?",
              "Taxonomic categories and taxonomical aids",
              "Systematics and binomial system of nomenclature",
              "Five kingdom classification",
              "Salient features and classification of plants and animals"
            ]
          },
          {
            name: "Structural Organisation in Animals and Plants",
            subtopics: [
              "Morphology and modifications",
              "Tissues",
              "Anatomy and functions of different parts of flowering plants",
              "Animal tissues",
              "Morphology, anatomy and functions of different systems"
            ]
          },
          {
            name: "Cell Structure and Function",
            subtopics: [
              "Cell theory and cell as the basic unit of life",
              "Structure of prokaryotic and eukaryotic cell",
              "Plant cell and animal cell",
              "Cell envelope, cell membrane, cell wall",
              "Cell organelles - structure and function"
            ]
          },
          {
            name: "Plant Physiology",
            subtopics: [
              "Transport in plants",
              "Mineral nutrition",
              "Photosynthesis",
              "Respiration",
              "Plant growth and development"
            ]
          },
          {
            name: "Human Physiology",
            subtopics: [
              "Digestion and absorption",
              "Breathing and Respiration",
              "Body fluids and circulation",
              "Excretory products and their elimination",
              "Locomotion and Movement"
            ]
          },
          {
            name: "Reproduction",
            subtopics: [
              "Reproduction in organisms",
              "Sexual reproduction in flowering plants",
              "Human Reproduction",
              "Reproductive health"
            ]
          },
          {
            name: "Genetics and Evolution",
            subtopics: [
              "Heredity and variation",
              "Inheritance of one gene and two genes",
              "Principles of inheritance and variation",
              "Molecular basis of inheritance",
              "Evolution"
            ]
          },
          {
            name: "Biology and Human Welfare",
            subtopics: [
              "Health and its relation to human welfare",
              "Pathogens",
              "Parasites causing human diseases",
              "Basic concepts of immunology",
              "Cancer",
              "AIDS"
            ]
          },
          {
            name: "Biotechnology and Its Applications",
            subtopics: [
              "Principles and process of biotechnology",
              "Genetic engineering",
              "Application of biotechnology in health and agriculture",
              "Biotechnological applications in agriculture"
            ]
          },
          {
            name: "Ecology and Environment",
            subtopics: [
              "Organisms and population",
              "Ecosystem",
              "Biodiversity and its conservation",
              "Environmental issues"
            ]
          }
        ]
      }
    }
  }
};

export default syllabusData;