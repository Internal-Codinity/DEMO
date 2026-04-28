import type { TechDataType } from "./types"

export const techData: TechDataType = {
  nodes: [
    {
      id: "cs",
      label: "Computer Science",
      type: "core",
      children: ["ai", "web", "cybersecurity", "gamedev", "iot", "datascience", "devops"],
      description:
        "Computer Science is the study of computation, automation, and information. It spans theoretical disciplines to practical techniques for implementing applications and systems.",
    },
    {
      id: "ai",
      label: "AI & ML",
      type: "field",
      children: ["ml", "nlp", "cv", "rl"],
      description:
        "Artificial Intelligence and Machine Learning focus on creating systems that can perform tasks that typically require human intelligence.",
    },
    {
      id: "web",
      label: "Web Development",
      type: "field",
      children: ["frontend", "backend", "fullstack"],
      description:
        "Web Development involves building and maintaining websites and web applications, covering everything from simple static pages to complex web applications.",
    },
    {
      id: "cybersecurity",
      label: "Cybersecurity",
      type: "field",
      children: ["network_security", "app_security", "cryptography"],
      description:
        "Cybersecurity focuses on protecting systems, networks, and programs from digital attacks aimed at accessing, changing, or destroying sensitive information.",
    },
    {
      id: "gamedev",
      label: "Game Development",
      type: "field",
      children: ["game_engines", "game_design", "game_graphics"],
      description:
        "Game Development is the process of creating video games, involving art, design, programming, and audio production.",
    },
    {
      id: "iot",
      label: "IoT & Embedded",
      type: "field",
      children: ["embedded_systems", "sensors", "iot_platforms"],
      description:
        "Internet of Things (IoT) and Embedded Systems involve creating connected devices and the software that runs on specialized hardware.",
    },
    {
      id: "datascience",
      label: "Data Science",
      type: "field",
      children: ["data_analysis", "big_data", "data_visualization"],
      description:
        "Data Science combines domain expertise, programming skills, and knowledge of math and statistics to extract meaningful insights from data.",
    },
    {
      id: "devops",
      label: "DevOps & Infrastructure",
      type: "field",
      children: ["cloud", "ci_cd", "containerization"],
      description:
        "DevOps combines software development and IT operations, aiming to shorten the development lifecycle and provide continuous delivery with high quality.",
    },

    // AI & ML children
    {
      id: "ml",
      label: "Machine Learning",
      type: "tech",
      children: ["tensorflow", "pytorch", "scikit_learn"],
      description:
        "Machine Learning is a subset of AI that provides systems the ability to automatically learn and improve from experience without being explicitly programmed.",
      resources: {
        books: ["Hands-On Machine Learning with Scikit-Learn and TensorFlow", "Deep Learning by Ian Goodfellow"],
        courses: ["Andrew Ng's Machine Learning Course", "Fast.ai Deep Learning"],
        github: ["scikit-learn/scikit-learn", "tensorflow/tensorflow"],
      },
      careers: ["Machine Learning Engineer", "AI Researcher"],
      influencers: ["Andrew Ng", "Yann LeCun", "Fei-Fei Li"],
      avg_salary: "$120,000",
    },
    {
      id: "nlp",
      label: "Natural Language Processing",
      type: "tech",
      children: ["transformers", "bert", "gpt"],
      description:
        "Natural Language Processing (NLP) is a field of AI that gives computers the ability to understand text and spoken words in the same way humans can.",
      resources: {
        books: ["Speech and Language Processing by Jurafsky & Martin", "Natural Language Processing with Python"],
        courses: ["Stanford CS224N: NLP with Deep Learning"],
        github: ["huggingface/transformers"],
      },
      careers: ["NLP Engineer", "Computational Linguist"],
      influencers: ["Sebastian Ruder", "Emily Bender"],
      avg_salary: "$125,000",
    },
    {
      id: "cv",
      label: "Computer Vision",
      type: "tech",
      description:
        "Computer Vision is a field of AI that enables computers to derive meaningful information from digital images, videos and other visual inputs.",
      resources: {
        books: ["Computer Vision: Algorithms and Applications", "Deep Learning for Computer Vision"],
        courses: ["CS231n: Convolutional Neural Networks for Visual Recognition"],
        github: ["opencv/opencv"],
      },
      careers: ["Computer Vision Engineer", "Perception Engineer"],
      influencers: ["Fei-Fei Li", "Andrej Karpathy"],
      avg_salary: "$130,000",
    },
    {
      id: "rl",
      label: "Reinforcement Learning",
      type: "tech",
      description:
        "Reinforcement Learning is an area of machine learning concerned with how software agents ought to take actions in an environment to maximize some notion of cumulative reward.",
      resources: {
        books: ["Reinforcement Learning: An Introduction by Sutton & Barto"],
        courses: ["David Silver's Reinforcement Learning Course"],
        github: ["openai/gym"],
      },
      careers: ["RL Research Scientist", "Game AI Developer"],
      influencers: ["David Silver", "Richard Sutton"],
      avg_salary: "$135,000",
    },

    // Web Development children
    {
      id: "frontend",
      label: "Frontend Development",
      type: "tech",
      children: ["react", "vue", "angular"],
      description:
        "Frontend development involves creating the user interface and experience of a website or web application that users interact with directly.",
      resources: {
        books: ["You Don't Know JS", "Eloquent JavaScript"],
        courses: ["Frontend Masters", "The Odin Project"],
        github: ["facebook/react", "vuejs/vue"],
      },
      careers: ["Frontend Developer", "UI Engineer"],
      influencers: ["Dan Abramov", "Sarah Drasner"],
      avg_salary: "$95,000",
    },
    {
      id: "backend",
      label: "Backend Development",
      type: "tech",
      children: ["nodejs", "python_backend", "java_backend"],
      description:
        "Backend development focuses on server-side logic, databases, and application APIs that power the frontend experience.",
      resources: {
        books: ["Designing Data-Intensive Applications", "Clean Code"],
        courses: ["Backend Masters", "Full Stack Open"],
        github: ["nodejs/node", "django/django"],
      },
      careers: ["Backend Developer", "API Engineer"],
      influencers: ["Martin Fowler", "Kent C. Dodds"],
      avg_salary: "$105,000",
    },
    {
      id: "fullstack",
      label: "Full Stack Development",
      type: "career",
      description:
        "Full Stack Development involves working on both the frontend and backend portions of an application, handling everything from user interfaces to databases.",
      resources: {
        books: ["The Full Stack Developer", "JavaScript: The Good Parts"],
        courses: ["The Complete Web Developer in 2023", "CS50's Web Programming"],
        github: ["gothinkster/realworld"],
      },
      careers: ["Full Stack Developer", "Software Engineer"],
      influencers: ["Wes Bos", "Traversy Media"],
      avg_salary: "$110,000",
    },

    // Frontend children
    {
      id: "react",
      label: "React",
      type: "tech",
      description:
        "React is a JavaScript library for building user interfaces, particularly single-page applications where UI updates are frequent.",
      resources: {
        books: ["React Up and Running", "Learning React"],
        courses: ["Epic React by Kent C. Dodds", "React - The Complete Guide"],
        github: ["facebook/react", "reactjs/reactjs.org"],
      },
      careers: ["React Developer", "Frontend Engineer"],
      influencers: ["Dan Abramov", "Kent C. Dodds"],
      avg_salary: "$100,000",
    },
    {
      id: "vue",
      label: "Vue.js",
      type: "tech",
      description:
        "Vue.js is a progressive JavaScript framework for building user interfaces, designed to be incrementally adoptable.",
      resources: {
        books: ["Vue.js: Up and Running", "Fullstack Vue"],
        courses: ["Vue Mastery", "Vue School"],
        github: ["vuejs/vue", "vuejs/vuex"],
      },
      careers: ["Vue Developer", "Frontend Engineer"],
      influencers: ["Evan You", "Sarah Drasner"],
      avg_salary: "$95,000",
    },
    {
      id: "angular",
      label: "Angular",
      type: "tech",
      description:
        "Angular is a platform and framework for building single-page client applications using HTML and TypeScript.",
      resources: {
        books: ["Angular: Up and Running", "ng-book: The Complete Book on Angular"],
        courses: ["Angular - The Complete Guide", "Angular University"],
        github: ["angular/angular", "angular/material"],
      },
      careers: ["Angular Developer", "Frontend Engineer"],
      influencers: ["Igor Minar", "Minko Gechev"],
      avg_salary: "$105,000",
    },

    // Backend children
    {
      id: "nodejs",
      label: "Node.js",
      type: "tech",
      description:
        "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine, used for building scalable network applications.",
      resources: {
        books: ["Node.js in Action", "Node.js Design Patterns"],
        courses: ["Node.js: The Complete Guide", "Advanced Node.js"],
        github: ["nodejs/node", "expressjs/express"],
      },
      careers: ["Node.js Developer", "Backend Engineer"],
      influencers: ["Ryan Dahl", "James Snell"],
      avg_salary: "$100,000",
    },
    {
      id: "python_backend",
      label: "Python Backend",
      type: "tech",
      children: ["django", "flask"],
      description:
        "Python is widely used for backend development due to its simplicity and powerful libraries, with frameworks like Django and Flask.",
      resources: {
        books: ["Two Scoops of Django", "Flask Web Development"],
        courses: ["Django for Everybody", "Python and Flask Bootcamp"],
        github: ["django/django", "pallets/flask"],
      },
      careers: ["Python Backend Developer", "Django Developer"],
      influencers: ["Adrian Holovaty", "Miguel Grinberg"],
      avg_salary: "$105,000",
    },
    {
      id: "java_backend",
      label: "Java Backend",
      type: "tech",
      children: ["spring", "hibernate"],
      description:
        "Java is a popular language for enterprise backend development, with frameworks like Spring providing robust solutions.",
      resources: {
        books: ["Spring in Action", "Effective Java"],
        courses: ["Spring & Hibernate for Beginners", "Java Programming Masterclass"],
        github: ["spring-projects/spring-framework", "hibernate/hibernate-orm"],
      },
      careers: ["Java Backend Developer", "Spring Developer"],
      influencers: ["Josh Bloch", "Rod Johnson"],
      avg_salary: "$110,000",
    },

    // Cybersecurity children
    {
      id: "network_security",
      label: "Network Security",
      type: "tech",
      description:
        "Network Security involves protecting the usability and integrity of your network and data, including both hardware and software technologies.",
      resources: {
        books: ["Network Security Essentials", "Practical Packet Analysis"],
        courses: ["CompTIA Security+", "Cisco CCNA Security"],
        github: ["wireshark/wireshark", "snort3/snort3"],
      },
      careers: ["Network Security Engineer", "Security Analyst"],
      influencers: ["Bruce Schneier", "Kevin Mitnick"],
      avg_salary: "$115,000",
    },
    {
      id: "app_security",
      label: "Application Security",
      type: "tech",
      description:
        "Application Security encompasses measures taken throughout the application's life-cycle to prevent exceptions in security policy or the underlying system.",
      resources: {
        books: ["The Web Application Hacker's Handbook", "OWASP Testing Guide"],
        courses: ["Web Security Academy", "Secure Coding in Java/JEE"],
        github: ["OWASP/CheatSheetSeries", "zaproxy/zaproxy"],
      },
      careers: ["Application Security Engineer", "Penetration Tester"],
      influencers: ["Jim Manico", "Troy Hunt"],
      avg_salary: "$120,000",
    },
    {
      id: "cryptography",
      label: "Cryptography",
      type: "tech",
      description:
        "Cryptography is the practice and study of techniques for secure communication in the presence of third parties.",
      resources: {
        books: ["Cryptography Engineering", "Serious Cryptography"],
        courses: ["Cryptography I by Stanford", "Applied Cryptography"],
        github: ["openssl/openssl", "google/tink"],
      },
      careers: ["Cryptographer", "Security Researcher"],
      influencers: ["Bruce Schneier", "Matthew Green"],
      avg_salary: "$130,000",
    },

    // DevOps children
    {
      id: "cloud",
      label: "Cloud Computing",
      type: "tech",
      children: ["aws", "azure", "gcp"],
      description:
        "Cloud Computing is the delivery of computing services over the internet, including servers, storage, databases, networking, software, and analytics.",
      resources: {
        books: ["AWS Certified Solutions Architect", "Google Cloud Platform in Action"],
        courses: ["AWS Certified Solutions Architect", "AZ-900: Microsoft Azure Fundamentals"],
        github: ["aws/aws-sdk-js", "Azure/azure-sdk-for-js"],
      },
      careers: ["Cloud Architect", "Cloud Engineer"],
      influencers: ["Werner Vogels", "Kelsey Hightower"],
      avg_salary: "$125,000",
    },
    {
      id: "ci_cd",
      label: "CI/CD",
      type: "tech",
      description:
        "Continuous Integration and Continuous Deployment (CI/CD) is a method to frequently deliver apps to customers by introducing automation into the stages of app development.",
      resources: {
        books: ["Continuous Delivery", "DevOps Handbook"],
        courses: ["DevOps with GitHub Actions", "Jenkins Essential Training"],
        github: ["jenkinsci/jenkins", "actions/starter-workflows"],
      },
      careers: ["DevOps Engineer", "Release Engineer"],
      influencers: ["Jez Humble", "Gene Kim"],
      avg_salary: "$115,000",
    },
    {
      id: "containerization",
      label: "Containerization",
      type: "tech",
      children: ["docker", "kubernetes"],
      description:
        "Containerization is the packaging of software code with just the operating system libraries and dependencies required to run the code to create a single lightweight executable—called a container—that runs consistently on any infrastructure.",
      resources: {
        books: ["Docker Deep Dive", "Kubernetes: Up and Running"],
        courses: ["Docker and Kubernetes: The Complete Guide", "Certified Kubernetes Administrator"],
        github: ["docker/docker-ce", "kubernetes/kubernetes"],
      },
      careers: ["Container Engineer", "Kubernetes Administrator"],
      influencers: ["Kelsey Hightower", "Brendan Burns"],
      avg_salary: "$120,000",
    },

    // Cloud children
    {
      id: "aws",
      label: "AWS",
      type: "tech",
      description:
        "Amazon Web Services (AWS) is a comprehensive, evolving cloud computing platform provided by Amazon that includes a mixture of infrastructure as a service (IaaS), platform as a service (PaaS) and packaged software as a service (SaaS) offerings.",
      resources: {
        books: ["AWS Certified Solutions Architect Study Guide", "AWS Lambda in Action"],
        courses: ["AWS Certified Solutions Architect", "AWS Developer Associate"],
        github: ["aws/aws-sdk-js", "aws-samples/aws-cdk-examples"],
      },
      careers: ["AWS Solutions Architect", "AWS DevOps Engineer"],
      influencers: ["Werner Vogels", "Jeff Barr"],
      avg_salary: "$130,000",
    },
    {
      id: "azure",
      label: "Azure",
      type: "tech",
      description:
        "Microsoft Azure is a cloud computing service created by Microsoft for building, testing, deploying, and managing applications and services through Microsoft-managed data centers.",
      resources: {
        books: ["Exam Ref AZ-900", "Azure for Architects"],
        courses: ["AZ-900: Microsoft Azure Fundamentals", "AZ-204: Developing Solutions for Microsoft Azure"],
        github: ["Azure/azure-sdk-for-js", "Azure-Samples/azure-samples-js-management"],
      },
      careers: ["Azure Solutions Architect", "Azure DevOps Engineer"],
      influencers: ["Scott Guthrie", "Mark Russinovich"],
      avg_salary: "$125,000",
    },
    {
      id: "gcp",
      label: "Google Cloud",
      type: "tech",
      description:
        "Google Cloud Platform (GCP) is a suite of cloud computing services that runs on the same infrastructure that Google uses internally for its end-user products.",
      resources: {
        books: [
          "Official Google Cloud Certified Associate Cloud Engineer Study Guide",
          "Google Cloud Platform in Action",
        ],
        courses: ["Google Cloud Platform Fundamentals", "Architecting with Google Compute Engine"],
        github: ["googleapis/google-cloud-node", "GoogleCloudPlatform/nodejs-docs-samples"],
      },
      careers: ["GCP Solutions Architect", "GCP Data Engineer"],
      influencers: ["Kelsey Hightower", "Urs Hölzle"],
      avg_salary: "$128,000",
    },

    // Containerization children
    {
      id: "docker",
      label: "Docker",
      type: "tech",
      description:
        "Docker is a set of platform as a service products that use OS-level virtualization to deliver software in packages called containers.",
      resources: {
        books: ["Docker Deep Dive", "Docker in Action"],
        courses: ["Docker Mastery", "Docker for the Absolute Beginner"],
        github: ["docker/docker-ce", "docker/compose"],
      },
      careers: ["Docker Engineer", "Container Specialist"],
      influencers: ["Solomon Hykes", "Jérôme Petazzoni"],
      avg_salary: "$110,000",
    },
    {
      id: "kubernetes",
      label: "Kubernetes",
      type: "tech",
      description:
        "Kubernetes is an open-source container-orchestration system for automating computer application deployment, scaling, and management.",
      resources: {
        books: ["Kubernetes: Up and Running", "Kubernetes in Action"],
        courses: ["Certified Kubernetes Administrator", "Kubernetes for Developers"],
        github: ["kubernetes/kubernetes", "kubernetes/minikube"],
      },
      careers: ["Kubernetes Administrator", "Cloud Native Engineer"],
      influencers: ["Kelsey Hightower", "Joe Beda"],
      avg_salary: "$125,000",
    },

    // Data Science children
    {
      id: "data_analysis",
      label: "Data Analysis",
      type: "tech",
      children: ["pandas", "r_lang"],
      description:
        "Data Analysis is the process of inspecting, cleansing, transforming, and modeling data with the goal of discovering useful information, informing conclusions, and supporting decision-making.",
      resources: {
        books: ["Python for Data Analysis", "R for Data Science"],
        courses: ["Data Analysis with Python", "Data Science Specialization"],
        github: ["pandas-dev/pandas", "tidyverse/ggplot2"],
      },
      careers: ["Data Analyst", "Business Intelligence Analyst"],
      influencers: ["Wes McKinney", "Hadley Wickham"],
      avg_salary: "$95,000",
    },
    {
      id: "big_data",
      label: "Big Data",
      type: "tech",
      children: ["hadoop", "spark"],
      description:
        "Big Data refers to data sets that are too large or complex to be dealt with by traditional data-processing application software.",
      resources: {
        books: ["Hadoop: The Definitive Guide", "Learning Spark"],
        courses: ["Big Data Specialization", "Apache Spark for Big Data Analysis"],
        github: ["apache/hadoop", "apache/spark"],
      },
      careers: ["Big Data Engineer", "Data Architect"],
      influencers: ["Doug Cutting", "Matei Zaharia"],
      avg_salary: "$120,000",
    },
    {
      id: "data_visualization",
      label: "Data Visualization",
      type: "tech",
      children: ["tableau", "d3js"],
      description:
        "Data Visualization is the graphic representation of data. It involves producing images that communicate relationships among the represented data to viewers.",
      resources: {
        books: ["Storytelling with Data", "The Visual Display of Quantitative Information"],
        courses: ["Data Visualization with Tableau", "D3.js Data Visualization"],
        github: ["d3/d3", "plotly/plotly.js"],
      },
      careers: ["Data Visualization Specialist", "BI Developer"],
      influencers: ["Edward Tufte", "Mike Bostock"],
      avg_salary: "$100,000",
    },

    // Game Development children
    {
      id: "game_engines",
      label: "Game Engines",
      type: "tech",
      children: ["unity", "unreal"],
      description:
        "Game Engines are software frameworks designed for the creation and development of video games, providing developers with the necessary tools and functionality.",
      resources: {
        books: ["Unity Game Development Cookbook", "Unreal Engine 4 for Beginners"],
        courses: ["Complete C# Unity Game Developer 2D", "Unreal Engine C++ Developer"],
        github: ["Unity-Technologies/UnityCsReference", "EpicGames/UnrealEngine"],
      },
      careers: ["Game Engine Developer", "Game Programmer"],
      influencers: ["Tim Sweeney", "John Carmack"],
      avg_salary: "$105,000",
    },
    {
      id: "game_design",
      label: "Game Design",
      type: "career",
      description:
        "Game Design is the art of applying design and aesthetics to create a game for entertainment or for educational, exercise, or experimental purposes.",
      resources: {
        books: ["The Art of Game Design", "Level Up! The Guide to Great Video Game Design"],
        courses: ["Game Design and Development Specialization", "Game Design: Art and Concepts"],
        github: ["godotengine/godot", "phaser/phaser"],
      },
      careers: ["Game Designer", "Level Designer"],
      influencers: ["Shigeru Miyamoto", "Sid Meier"],
      avg_salary: "$90,000",
    },
    {
      id: "game_graphics",
      label: "Game Graphics",
      type: "tech",
      description:
        "Game Graphics involves creating visual content for video games, including 2D and 3D models, textures, animations, and special effects.",
      resources: {
        books: ["Real-Time Rendering", "Digital Lighting and Rendering"],
        courses: ["3D Game Art with Blender", "Character Creation for Video Games"],
        github: ["blender/blender", "KhronosGroup/glTF"],
      },
      careers: ["Game Artist", "Technical Artist"],
      influencers: ["Keita Takahashi", "Kim Swift"],
      avg_salary: "$85,000",
    },

    // IoT children
    {
      id: "embedded_systems",
      label: "Embedded Systems",
      type: "tech",
      children: ["arduino", "raspberry_pi"],
      description:
        "Embedded Systems are computer systems with a dedicated function within a larger mechanical or electrical system, often with real-time computing constraints.",
      resources: {
        books: ["Making Embedded Systems", "Programming Embedded Systems"],
        courses: ["Introduction to Embedded Systems", "Embedded Systems - Shape The World"],
        github: ["arduino/Arduino", "raspberrypi/linux"],
      },
      careers: ["Embedded Systems Engineer", "Firmware Developer"],
      influencers: ["Jack Ganssle", "Eben Upton"],
      avg_salary: "$110,000",
    },
    {
      id: "sensors",
      label: "Sensors & Actuators",
      type: "tech",
      description:
        "Sensors and Actuators are devices that allow IoT systems to interact with the physical world, gathering data and performing actions.",
      resources: {
        books: ["Sensors and Actuators: Control System Instrumentation", "Practical Electronics for Inventors"],
        courses: ["Sensors and Sensor Circuits", "IoT Sensors and Devices"],
        github: ["adafruit/Adafruit_Sensor", "sparkfun/SparkFun_Sensors"],
      },
      careers: ["Sensor Systems Engineer", "IoT Hardware Developer"],
      influencers: ["Limor Fried", "Massimo Banzi"],
      avg_salary: "$95,000",
    },
    {
      id: "iot_platforms",
      label: "IoT Platforms",
      type: "tech",
      description:
        "IoT Platforms are the support software that connects everything in an IoT system, from the devices and sensors to the data networks and applications.",
      resources: {
        books: ["Building the Web of Things", "Designing Connected Products"],
        courses: ["AWS IoT: Developing and Deploying an Internet of Things", "Microsoft Azure IoT Developer"],
        github: ["aws/aws-iot-device-sdk-js", "Azure/azure-iot-sdk-node"],
      },
      careers: ["IoT Solutions Architect", "IoT Cloud Engineer"],
      influencers: ["Kevin Ashton", "Dominique Guinard"],
      avg_salary: "$115,000",
    },

    // Resources
    {
      id: "programming_books",
      label: "Programming Books",
      type: "resource",
      description: "Essential books for learning programming and computer science concepts.",
      resources: {
        books: [
          "Clean Code by Robert C. Martin",
          "The Pragmatic Programmer by Andrew Hunt & David Thomas",
          "Design Patterns by Gang of Four",
          "Introduction to Algorithms by CLRS",
          "Code Complete by Steve McConnell",
        ],
      },
    },
    {
      id: "online_courses",
      label: "Online Courses",
      type: "resource",
      description: "Popular online platforms and courses for learning programming and computer science.",
      resources: {
        courses: [
          "CS50: Introduction to Computer Science (Harvard)",
          "The Odin Project (Web Development)",
          "freeCodeCamp",
          "Coursera: Machine Learning by Andrew Ng",
          "Udacity: Nanodegrees",
        ],
      },
    },
    {
      id: "coding_platforms",
      label: "Coding Platforms",
      type: "resource",
      description: "Platforms for practicing coding skills and participating in challenges.",
      resources: {
        github: ["LeetCode", "HackerRank", "CodeWars", "Project Euler", "Exercism"],
      },
    },
  ],
}
