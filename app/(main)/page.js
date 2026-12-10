import { Suspense } from "react";
import PostsList from "./_component/Posts-list";
import ContactForm from "./_component/contact-form";

//export const dynamic = "force-dynamic";
// Suspense to change to dynamic
export const metadata = {
  title: "Home",
};

export default async function Home() {
  return (
    <div>
      <ContactForm/>
      <PostsList />
    </div>
      
    
  );
}
