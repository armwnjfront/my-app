import CreatePostForm from "./_componenets/create-post-form";
import CreateTagForm from "./_componenets/create-tag-form";
import DeletePostForm from "./_componenets/delete-post-form";
import DeleteTagForm from "./_componenets/delete-tag-form";
import UpdatePostForm from "./_componenets/update-post-form";

export default function Posts() {
  return (
    <div className="flex gap-2">
      <div className="flex flex-col flex-2 gap-5 p-10 shadow-2xl shadow-white ">
        <h1 className="text-3xl font-bold"> CRAD Form </h1>
        <CreatePostForm />
        <DeletePostForm />
        <UpdatePostForm />
      </div >
      <div className="flex-1">
        <CreateTagForm/>
        <DeleteTagForm />
      </div>
    </div>
  );
}
