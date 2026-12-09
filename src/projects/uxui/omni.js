<<<<<<< HEAD
import { Link } from "react-router-dom";
import omniAnimation from "./omniAnimation.json";

const omni = { //todo projeto é necessário mudar o nome do const
  
    title: "Omni", //o título tem que ser exatamente igual ao nome do arquivo, se não dá ruim
    year: "2026",
    // link: "genera.com.br", //opcional 
    color: "bg-[#620937] dark:bg-[#3D0727]", //cores do projeto, só escolher no tailwind
    image: `${process.env.PUBLIC_URL}/img/photos/Cover-omni.png`, //imagem de fundo do hero
    thumb: `${process.env.PUBLIC_URL}/img/photos/Cover-opea.png`, //thumbnail
    description:
      "A unified experience to manage securitization operations.",
    scope: "Product Design",
    type: "Company Project",
    duration: "12 Months", //opcional
  
    contents: [
      {
        //texto e descrição simples
        title: "What it is",
        description:
          "Omni is an integrated securitization management platform that connects and organizes workflows across different user profiles, providing visibility, control, and transparency from start to finish.",
      },
           
  {
        Duo: [
          //imagem em duas colunas
          {
            
            imgDuo:
              "../img/photos/Onboarding.png",
          },
          {
          
            imgDuo:
            "../img/photos/Bot.png",
          },
        ],
      },
     
     {
      title: "The challenge",
      description: "Before Omni, the platform only supported the debtor portal, where users could view installments and renegotiate debts. Other user profiles (such as borrowers and investors) did not have direct access to information about their operations.To track performance, payments, or events, users had to rely on analysts, navigate multiple systems, spreadsheets, and lengthy documents. The project challenge was to unify this ecosystem and make information accessible to all involved profiles. Proposed value:",
                
    },
    {
      quote: "Transform a complex and fragmented process into a clear, integrated, data-driven experience.",
    },
       {
      title: "My Role",
    

    },
{
columns: [
 {
    icon: "UsersIcon",
    text: "User profile research and understanding of user needs",
  },
  {
    icon: "ChartBarIcon",
    text: "Market research in securitization and investments, including benchmarking of key players",
  },
  {
    icon: "LightBulbIcon",
    text: "Feature definition in collaboration with the Product Manager and stakeholders",
  },
  {
    icon: "Squares2X2Icon",
    text: "Information architecture definition and user flow mapping",
  },
  {
    icon: "CursorArrowRaysIcon",
    text: "High-fidelity design and prototyping for the MVP",
  },
  {
    icon: "ClipboardDocumentCheckIcon",
    text: "Usability testing and user interviews to validate the MVP",
  },
  {
    icon: "ArrowPathIcon",
    text: "Iterations and refinements based on testing insights",
  },
  
],
},



    
     
      
      
     {
        title: "Key Features",
        subtitle: "Dinamic Dashboard",
        description: "Omni allows each user to configure their dashboard according to their needs. Users can choose a ready-made template or create one from scratch, adding only relevant cards. Cards can be edited, resized, duplicated, or removed, ensuring flexibility and continuous adaptation based on real usage.",
    },
 {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/dashboard.png`
    },



      {
        title: "Debtor Portal",
        description: "A portal to track and renegotiate debts across Agribusiness, Corporate, or Real Estate profiles.",
   
      },
       {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/devedor.png`
    },
      

      {
      title: "Investor Portal",
      },
        {
            description:
          "The Investor Portal centralizes issuance and investment portfolio information in a single environment. Investors can create and share portfolios, view consolidated data or portfolio-specific data, and track relevant events such as obligations, assemblies, and ratings.",
        },
           
      
      
 {
        Duo: [
          //imagem em duas colunas
          {
           
            imgDuo:
              "../img/photos/investidor1.png",
          },
          {
         
            imgDuo:
            "../img/photos/investidor2.png",
          },
        ],
      },


      {
      title: "Help Portal",
      },
  
        {
            description:
          "A dedicated space for platform questions, with support content and a chatbot always available to assist users.",
        },
           {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/ajuda.png`
    },
      
      
      

    {
      title: "Style Guide",
      description: "To ensure consistency between design and development, a style guide was created with the platform’s components, including states, variations, and interactions.",
    },
            
    
    {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/DS.png`
    },
 {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/icons.png`
    },

      {
        title: "Results and user feedback",
        description:"For the first version, usability tests were conducted with 17 participants. Most issues identified related to interaction elements such as clickable area size, missing links in navigation buttons, inconsistent hover states, and unclear portfolio flows. Performance issues such as loading delays and document download problems were also identified.",

      },
{
  inlineColumns: [
    {
        title: "Insights",
        description: "Testing highlighted the need to standardize interaction patterns and reduce ambiguity in user flows, especially in portfolio management. The focus shifted to simplifying critical paths, reinforcing visual feedback, and making actions more predictable.",
          
    },
    {
      img: `${process.env.PUBLIC_URL}/img/photos/teste.png`,
    }
  ],
},
      
 
{
  title: "Iterations and improvements",
  description:
    "Based on the usability testing insights, I implemented the identified corrections and refined the platform experience. The improvements focused on increasing interaction consistency, clarifying navigation, and simplifying key user flows.",
},
{
  columns: [
    {
      icon: "CursorArrowRaysIcon",
      text: "Expanded clickable areas and corrected missing navigation links to make interactions more accessible and reliable.",
    },
    {
      icon: "Squares2X2Icon",
      text: "Standardized hover states and interaction patterns to create a more consistent experience across the platform.",
    },
    {
      icon: "ArrowPathIcon",
      text: "Refined portfolio management flows to make navigation clearer and actions more intuitive.",
    },
    {
      icon: "CheckCircleIcon",
      text: "Improved visual feedback to make system responses and action outcomes more predictable.",
    },
  ],
},


{
  title: "Conclusion",
          description:
            "Omni centralized operation tracking into a single environment and is now used recurrently by users. 76% of sessions are from returning users, indicating strong integration into daily workflows. 24% are new users, showing gradual adoption by new profiles.",
            
        },
        
        {
      
     
      columns: [
        {
          icon: "UsersIcon", 
          bigNumber: "76%",
          text: "Returning users",
          //aditional: "Outro texto se quiser",
        },
        {
          icon: "UserPlusIcon", 
          bigNumber: "24%",
          text: "New users",
        },
        
      
      ],
      
      
   
    },
   
        {
      title: "Main Results",
      columns: [
        {
          text: "✅ Reduced dependence on analysts and spreadsheets",
        },
        {
          text: "✅ Fewer systems required to manage operations",
        },
        {
          text: "✅ Direct access to information by user profile",
        },
        {
          text: "✅ Clearer, more centralized experience",
        },
        {
          text: "✅ Clean and dynamic interface supporting daily workflows",
        },
        
      ],
    },
        
 //{
  //video: `${process.env.PUBLIC_URL}/img/photos/omni.mp4`
//},
{
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/Omni-final.png`
    },

{
  title: "Thank you for following my work!",
  description: (
    <>
      If you enjoyed it and would like to see more, send me a message through the{" "}
      <Link
        to="/contact"
        className="underline hover:no-underline inline-flex"
      >
        contact page
      </Link>
      {" "}or send an email to:{" "}
      <a
        href="mailto:juliacristinap.santos@gmail.com"
        className="underline hover:no-underline"
      >
        juliacristinap.santos@gmail.com
      </a>
    </>
  )
}

    ],
  };
  
  
  export default omni;
  
=======

import { Link } from "react-router-dom";
import omniAnimation from "./omniAnimation.json";

const omni = { //todo projeto é necessário mudar o nome do const

    title: "Omni", //o título tem que ser exatamente igual ao nome do arquivo, se não dá ruim
    year: "2026",
    // link: "genera.com.br", //opcional 
    color: "bg-[#620937] dark:bg-[#3D0727]", //cores do projeto, só escolher no tailwind
    image: `${process.env.PUBLIC_URL}/img/photos/Cover-omni.png`, //imagem de fundo do hero
    thumb: `${process.env.PUBLIC_URL}/img/photos/Cover-opea.png`, //thumbnail
    description:
      "An integrated experience for managing securitization operations.",
    scope: "Product Design",
    type: "Company Project",
    duration: "12 Months", //opcional
  
    contents: [
      {
        //texto e descrição simples
        title: "What it is",
        description:
          "Omni is an integrated securitization management platform that connects different user profiles and centralizes operational information and workflows in a single environment. The project expanded Opea's digital experience beyond the debtor portal, giving assignors, borrowers, and investors greater autonomy, visibility, and transparency over their operations.",
      },
           
  {
        Duo: [
          //imagem em duas colunas
          {
            
            imgDuo:
              "../img/photos/Onboarding.png",
          },
          {
          
            imgDuo:
            "../img/photos/Bot.png",
          },
        ],
      },
     
     {
      title: "The challenge",
      description: "Before Omni, Opea's digital experience was limited to the debtor portal, where users could view installments and renegotiate debts. Other profiles, such as assignors, borrowers, and investors, had no direct access to information about their operations. To track performance, payments, and relevant events, they relied on analysts, multiple systems, spreadsheets, and lengthy documents.\n\nThis fragmented experience made information harder to access and increased reliance on intermediated processes. The challenge was to expand the digital experience across different user profiles, transforming a fragmented ecosystem into an integrated platform that would give clients greater autonomy and make it easier to monitor their operations.\n\nThe main product and business objectives were to:",
                
    },
    {
      quote: "Expand operational digitization, reduce reliance on manual processes and analysts, improve access to information, and strengthen relationships with clients and investors.",
    },
       {
      title: "My Role",
    

    },
{
columns: [
 {
    icon: "UsersIcon",
    text: "User research: investigating different user profiles, operational needs, and usage contexts.",
  },
  {
    icon: "ChartBarIcon",
    text: "Domain research and benchmarking: exploring the securitization and investment markets, analyzing solutions and industry references.",
  },
  {
    icon: "LightBulbIcon",
    text: "Product definition: collaborating with the Product Manager and stakeholders to define features and the MVP scope.",
  },
  {
    icon: "Squares2X2Icon",
    text: "Information architecture: structuring information and mapping user flows for each profile.",
  },
  {
    icon: "CursorArrowRaysIcon",
    text: "Design and prototyping: creating high-fidelity interfaces and prototypes for the MVP.",
  },
  {
    icon: "ClipboardDocumentCheckIcon",
    text: "Research and validation: conducting interviews and usability tests to evaluate key user flows.",
  },
  {
    icon: "ArrowPathIcon",
    text: "Experience iteration: refining flows and interactions based on research and testing insights.",
  },
  
],
},



    
     
      
      
     {
        title: "Key Features",
        subtitle: "Dynamic Dashboard",
        description: "Omni offers customizable dashboards that allow users to adapt their workspace to their specific information needs.\n\nUsers can start with predefined templates or build dashboards from scratch, adding and organizing cards based on the information most relevant to their routines.\n\nThe modular structure allows users to edit, resize, duplicate, and remove elements, accommodating different monitoring needs without restricting everyone to the same information layout.",
    },
 {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/dashboard.png`
    },



      {
        title: "Debtor Portal",
        description: "An evolution of the existing debt monitoring and renegotiation experience, allowing users to track operations across Agribusiness, Corporate, and Real Estate segments. The portal preserves essential debtor workflows within an experience integrated into the broader platform.",
   
      },
       {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/devedor.png`
    },
      

      {
      title: "Investor Portal",
      },
        {
            description:
          "The portal centralizes issuance and investment portfolio information in a single environment. Investors can create and share portfolios, view consolidated or portfolio-specific data, and track relevant events such as obligations, assemblies, and ratings.\n\nBy organizing information that was previously distributed across different sources, the solution makes it easier to monitor investment operations.",
        },
           
      
      
 {
        Duo: [
          //imagem em duas colunas
          {
           
            imgDuo:
              "../img/photos/investidor1.png",
          },
          {
         
            imgDuo:
            "../img/photos/investidor2.png",
          },
        ],
      },


      {
      title: "Help Portal",
      },
  
        {
            description:
          "A dedicated space for user support and guidance, bringing together platform resources and a chatbot to help users navigate the experience and find answers to their questions.",
        },
           {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/ajuda.png`
    },
      
      
      

    {
      title: "Style Guide",
      description: "To support implementation and ensure visual and functional consistency, I created a style guide documenting the platform's components, including their variations, states, and interaction behaviors.",
    },
            
    
    {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/DS.png`
    },
 {
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/icons.png`
    },

      {
        title: "Research and user feedback",
        description:"To validate the first version of Omni, I conducted usability tests with 17 participants, evaluating key workflows and identifying usability issues across the platform.\n\nBeyond interaction and navigation issues, testing revealed important insights into portfolio management and how investors needed to access information. Two findings stood out:",
      },
{
  inlineColumns: [
    {
        title: "Issuance selection and portfolio context",
        description: "The experience needed to make it clear that users were selecting issuances to add to their portfolios, rather than simply searching for available issuances.",
          
    },
    {
      title: "Bulk actions",
      description: "Users needed to perform actions on multiple items at once rather than handling each operation individually. This revealed an opportunity to improve portfolio management workflows.",
    }
  ],
},
      
{
  title: "Iterations and improvements",
  description: "Based on testing insights, I refined the experience with a focus on consistency, clarity, and efficiency across key workflows.",
},
{
  columns: [
    {
      icon: "Squares2X2Icon",
      text: "Portfolio management: revisiting workflows to support issuance search and bulk actions.",
    },
    {
      icon: "CursorArrowRaysIcon",
      text: "Navigation: expanding clickable areas and fixing missing links to make interactions more accessible and reliable.",
    },
    {
      icon: "LightBulbIcon",
      text: "Consistency: standardizing hover states and component behaviors.",
    },
    {
      icon: "ClipboardDocumentCheckIcon",
      text: "Visual feedback: refining feedback patterns to make system responses and action outcomes more predictable.",
    },
  ],
},
{
  inlineColumns: [
    {
        title: "From insights to improvements",
        description: "Usability findings informed refinements to portfolio workflows, navigation, and interaction patterns, making the experience clearer and more predictable.",
          
    },
    {
      img: `${process.env.PUBLIC_URL}/img/photos/teste.png`,
    }
  ],
},
      
{
  title: "Results and adoption",
  description:
    "Omni brought operational monitoring into a single environment, expanding direct access to information across different user profiles.\n\nClarity data showed that 76% of sessions came from returning visitors, while 24% came from new visitors. This provides an initial signal of continued platform usage and points to opportunities to expand adoption among new users and profiles.",
            
        },
        
        {
      
     
      columns: [
        {
          icon: "UsersIcon", 
          bigNumber: "76%",
          text: "Returning sessions",
          //aditional: "Outro texto se quiser",
        },
        {
          icon: "UserPlusIcon", 
          bigNumber: "24%",
          text: "New visitor sessions",
        },
        
      
      ],
      
      
   
    },
   
        {
      title: "Main Results",
      columns: [
        {
          text: "Centralized operational monitoring in a single environment",
        },
        {
          text: "Direct access to information across different user profiles",
        },
        {
          text: "Portfolio, issuance, and event information organized in one platform",
        },
        {
          text: "Flexible dashboards adapted to different information needs",
        },
        {
          text: "Navigation and interaction flows refined through user testing",
        },
        
      ],
    },
        
 //{
  //video: `${process.env.PUBLIC_URL}/img/photos/omni.mp4`
//},
{
      //imagem tamanho padrão
      img: `${process.env.PUBLIC_URL}/img/photos/Omni-final.png`
    },

{
  title: "Thank you for following my work!",
  description: (
    <>
      If you would like to explore more projects or get in touch, visit my{" "}
      <Link
        to="/contact"
        className="underline hover:no-underline inline-flex"
      >
        contact page
      </Link>
      {" "}or send me an email at:{" "}
      <a
        href="mailto:juliacristinap.santos@gmail.com"
        className="underline hover:no-underline"
      >
        juliacristinap.santos@gmail.com
      </a>
    </>
  )
}

    ],
  };
  
  
  export default omni;
>>>>>>> fdf986c (changes on omni project)
