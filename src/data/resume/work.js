/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * @property {string} name - Name of the company
 * @property {string} position - Position title
 * @property {string} url - Company website
 * @property {string} startDate - Start date of the position in YYYY-MM-DD format
 * @property {string|undefined} endDate - End date of the position in YYYY-MM-DD format.
 * If undefined, the position is still active.
 * @property {string|undefined} summary - html/markdown summary of the position
 * @property {string[]} highlights - plain text highlights of the position (bulleted list)
 */

const work = [
  {
    name: 'Bitly',
    position: 'Sr. Software Engineer',
    url: 'https://bitly.com',
    startDate: '2023-10-01',
    endDate: '2024-09-01',
    highlights: [
      'Architected and deployed highly scalable microservices using Kubernetes and Docker to streamline the URL shortening process, reducing API latency by 35%.',
      'Designed and built scalable frontend applications using React, Node.js, and TypeScript, improving overall page load speeds by 30%.',
      'Integrated React Hooks and Redux to optimize state management and boost application performance across various platforms.',
      'Led the migration to serverless architecture using AWS Lambda, ensuring high availability and cost efficiency for the platform.',
      'Developed and maintained backend APIs using Node.js, enhancing data retrieval speed by 20%.',
    ],
  },
  {
    name: 'Meta',
    position: 'Engineering Manager',
    url: 'https://meta.com',
    startDate: '2021-10-01',
    endDate: '2023-09-01',
    highlights: [
      'Managed the development of healthcare applications using React, Node.js, ASP.NET, and Azure, resulting in a 50% reduction in response times for emergency services.',
      'Spearheaded the transition from Vue.js to React, driving better performance and maintainability of the platform.',
      'Directed the integration of ASP.NET Core with React and Node.js to create highly interactive data-driven dashboards for emergency response analytics.',
      'Oversaw the implementation of backend services with Node.js and Express, improving API efficiency and reducing latency by 40%.',
    ],
  },
  {
    name: 'Atlassian',
    position: 'Software Engineer',
    url: 'https://www.atlassian.com/',
    startDate: '2018-04-01',
    endDate: '2020-03-01',
    highlights: [
      'Developed and maintained features for Jira Cloud using React and Java, improving overall responsiveness by 25%.',
      'Led the migration of Confluence UI components from legacy systems to React, ensuring seamless user experience across Atlassian’s suite.',
      'Built RESTful APIs integrated with React for smoother user interactions and increased third-party integration by 40%.',
    ],
  },
  {
    name: 'ICON',
    position: 'Software Engineer',
    url: 'https://iconsoft.io/',
    startDate: '2015-04-01',
    endDate: '2018-03-01',
    highlights: [
      'Led the development of internal applications for Azure DevOps, using React and ASP.NET Core to build scalable and maintainable UIs.',
      'Migrated critical legacy application features to a React frontend, improving page load time and user interaction efficiency by 25%.',
      'Integrated React components with ASP.NET APIs, enabling real-time data visualization for Azure-based cloud tools and enhancing operational monitoring.',
    ],
  },
  {
    name: 'ICON',
    position: 'Software Engineer',
    url: 'https://iconsoft.io/',
    startDate: '2014-10-01',
    endDate: '2015-03-01',
    highlights: [
      'Assisted in the development of internal tools for Azure DevOps, utilizing React to build dynamic and responsive user interfaces.',
      'Contributed to the migration of a legacy dashboard to a React-based frontend, enhancing user engagement by 15%.',
      'Supported ASP.NET-based backend integration for cloud management tools, enabling seamless data exchange between frontend and backend systems.',
    ],
  },
];

export default work;
