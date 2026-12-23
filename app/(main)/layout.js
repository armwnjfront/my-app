import Header from "@/app/(main)/_component/Header";
import SiteFooter from "@/app/(main)/_component/site-footer";
import ReactQuery from "../context/react-query";
import "./main.css";

export default function MainLayOut({ children }) {
  return (
    <ReactQuery>
      <div className="site-shell">
        <Header />
        {children}
        <SiteFooter />
      </div>
    </ReactQuery>
  );
}
