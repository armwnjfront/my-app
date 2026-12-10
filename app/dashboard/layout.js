import ReactQuery from "../context/react-query";
import SideBar from "./_component/sidebar";


export default function DashboardLayout({children}){
  return (
    <div className="flex gap-3">
    <SideBar/>
    <div className="grow p-10">
        <ReactQuery>{children}</ReactQuery>
    </div>

    </div>
  )
}