import { useEffect } from "react";
import styles from "./PageLayout.module.css";

const PageLayout = ({ title, description, children }) => {
  useEffect(() => {
    // title
    document.title = title ? `${title} | MyWebsite` : "MyWebsite";

    // meta description
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);

  return <div className={styles.container}> <main className="main">
        {children}
      </main></div>;
};

export default PageLayout;


// import styles from './PageLayout.module.css'


// const PageLayout = ({ children }) => {
//   return (
//     <div className={styles.container}>
//       {children}
//     </div>
//   );
// };
// export default PageLayout;