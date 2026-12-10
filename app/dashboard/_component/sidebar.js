import {
  LayoutDashboardIcon,
  LogOut,
  Pen,
  ShoppingCartPlus,
} from "lucide-react";
import Link from "next/link";

export default function SideBar() {
  return (
    <div className="flex flex-col gap-8 p-7 shadow h-dvh  *:p-2 *:shadow *:rounded-xl">
      <Link
        prefetch={true}
        href={"/dashboard"}
        className="hover:transition-all hover:bg-blue-300"
      >
        <LayoutDashboardIcon size={38} />
      </Link>
      <Link
        prefetch={true}
        href={"/dashboard/posts"}
        className="hover:transition-all hover:bg-blue-300"
      >
        <Pen size={38} />
      </Link>

      <Link
        prefetch={true}
        href={"/"}
        className="hover:transition-all hover:bg-red-600"
      >
        <LogOut size={38} />
      </Link>
    </div>
  );
}
