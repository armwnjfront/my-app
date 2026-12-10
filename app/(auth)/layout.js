import ReactQuery from "../context/react-query";

export default function AuthLayout({children}){
    return <ReactQuery>{children}</ReactQuery>
}