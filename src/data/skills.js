import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiMui,
  SiRedux,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiCloudflare,
  SiFigma,
  SiAxios,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiBackblaze,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import { TbApi, TbDeviceMobile, TbCloud } from "react-icons/tb";

export const skills = {
  frontend: {
    title: "Frontend",
    icon: "⚛️",
    skills: [
      {
        name: "HTML5",
        icon: <SiHtml5 style={{ color: "#E34F26" }} />,
      },
      {
        name: "CSS3",
        icon: <SiCss style={{ color: "#1572B6" }} />,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript style={{ color: "#F7DF1E" }} />,
      },
      {
        name: "React.js",
        icon: <SiReact style={{ color: "#61DAFB" }} />,
      },
      {
        name: "Material UI",
        icon: <SiMui style={{ color: "#007FFF" }} />,
      },
      {
        name: "Responsive",
        icon: <TbDeviceMobile style={{ color: "#10B981" }} />,
      },
    ],
  },

  api: {
    title: "API & Integration",
    icon: "🔌",
    skills: [
      {
        name: "REST APIs",
        icon: <TbApi style={{ color: "#8B5CF6" }} />,
      },
      {
        name: "Axios",
        icon: <SiAxios style={{ color: "#5A29E4" }} />,
      },
      {
        name: "Fetch API",
        icon: <SiJavascript style={{ color: "#F7DF1E" }} />,
      },
    ],
  },

  stateManagement: {
    title: "State Management",
    icon: "📦",
    skills: [
      {
        name: "Context API",
        icon: <SiReact style={{ color: "#61DAFB" }} />,
      },
      {
        name: "Redux Toolkit",
        icon: <SiRedux style={{ color: "#764ABC" }} />,
      },
    ],
  },

  tools: {
    title: "Tools & Platforms",
    icon: "🛠️",
    skills: [
      {
        name: "Git",
        icon: <SiGit style={{ color: "#F05032" }} />,
      },
      {
        name: "GitHub",
        icon: <SiGithub style={{ color: "#181717" }} />,
      },
      {
        name: "VS Code",
        icon: <VscVscode style={{ color: "#007ACC" }} />,
      },
      {
        name: "Figma",
        icon: <SiFigma style={{ color: "#F24E1E" }} />,
      },
      {
        name: "Chrome DevTools",
        icon: <SiJavascript style={{ color: "#F7DF1E" }} />,
      },
      {
        name: "Postman",
        icon: <SiPostman style={{ color: "#FF6C37" }} />,
      },
    ],
  },

  backend: {
    title: "Backend",
    icon: "⚙️",
    skills: [
      {
        name: "Node.js",
        icon: <SiNodedotjs style={{ color: "#339933" }} />,
      },
      {
        name: "Express.js",
        icon: <SiExpress style={{ color: "#000000" }} />,
      },
    ],
  },

  database: {
    title: "Database",
    icon: "🗄️",
    skills: [
      {
        name: "MongoDB",
        icon: <SiMongodb style={{ color: "#47A248" }} />,
      },
      {
        name: "Mongoose",
        icon: <SiMongoose style={{ color: "#880000" }} />,
      },
    ],
  },

  cloudStorage: {
    title: "Cloud Storage",
    icon: "☁️",
    skills: [
      {
        name: "Backblaze B2",
        icon: <SiBackblaze style={{ color: "#E21E29" }} />,
      },
      {
        name: "AWS SDK",
        icon: <TbCloud style={{ color: "#FF9900" }} />,
      },
      {
        name: "S3-Compatible Storage",
        icon: <TbCloud style={{ color: "#FF9900" }} />,
      },
    ],
  },

  fileHandling: {
    title: "File Handling",
    icon: "📁",
    skills: [
      {
        name: "Multer",
        icon: <SiNodedotjs style={{ color: "#339933" }} />,
      },
      {
        name: "Busboy",
        icon: <SiNodedotjs style={{ color: "#339933" }} />,
      },
      {
        name: "QR Code",
        icon: <SiJavascript style={{ color: "#F7DF1E" }} />,
      },
      {
        name: "UUID",
        icon: <SiJavascript style={{ color: "#F7DF1E" }} />,
      },
    ],
  },

  deployment: {
    title: "Deployment",
    icon: "🚀",
    skills: [
      {
        name: "Vercel",
        icon: <SiVercel style={{ color: "#000000" }} />,
      },
      {
        name: "Netlify",
        icon: <SiNetlify style={{ color: "#00C7B7" }} />,
      },
      {
        name: "Cloudflare",
        icon: <SiCloudflare style={{ color: "#F38020" }} />,
      },
    ],
  },
};
