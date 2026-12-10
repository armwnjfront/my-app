import Header from "@/app/(main)/_component/Header";
import ReactQuery from "../context/react-query";

export default function MainLayOut({ children }) {
  return (
    <>
      <ReactQuery>
        <Header />
        {children}
      </ReactQuery>
    </>
  );
}
