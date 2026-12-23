import {
  LayoutDashboardIcon,
  LogOut,
  Pen,
} from "lucide-react";
import Link from "next/link";

export default function SideBar() {
  return (
    <aside className="dashboard-sidebar">
      <Link href="/" className="site-brand" aria-label="next.app home">
        <span className="site-brand__mark" aria-hidden="true">
          N
        </span>
        <span>next.app</span>
      </Link>
      <p className="sidebar-caption">Workspace</p>
      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        <Link prefetch href="/dashboard" className="sidebar-link">
          <LayoutDashboardIcon size={19} />
          <span>Overview</span>
        </Link>
        <Link prefetch href="/dashboard/posts" className="sidebar-link">
          <Pen size={19} />
          <span>Posts & tags</span>
        </Link>
        <Link href="/" className="sidebar-link">
          <LogOut size={19} />
          <span>Back to site</span>
        </Link>
      </nav>
      <div className="sidebar-footer">
        Your creative workspace
        <br />
        Ideas start here.
      </div>
    </aside>
  );
}
