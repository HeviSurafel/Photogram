import React from "react";
import homeIcon from "@/assets/icons/home.svg";
import addIcon from "@/assets/icons/add.svg";
import logOuticon from "@/assets/icons/logout.svg";
import myphotosIcon from "@/assets/icons/myphotos.svg";
import settingIcon from "@/assets/icons/setting.svg";
import profileIcon from "@/assets/icons/profile.svg";
import notificationIcon from "@/assets/icons/notification.svg";
import directIcon from "@/assets/icons/direct.svg";
const navItems = [
  {
    name: "Home",
    icon: homeIcon,
    href: "/",
  },
  {
    name: "Add Photos",
    icon: addIcon,
    href: "/post",
  },
  {
    name: "My Photos",
    icon: myphotosIcon,
    href: "/myphotos",
  },
  {
    name: "Profile",
    icon: profileIcon,
    href: "/profile",
  },
  {
    name: "Notifications",
    icon: notificationIcon,
    href: "#",
  },
  {
    name: "Direct",
    icon: directIcon,
    href: "#",
  },
  {
    name: "Settings",
    icon: settingIcon,
    href: "#",
  },
];

const Sidebar = () => {
  return (
    <nav className="flex flex-col space-x-2 relative  h-screen max-w-sm w-full">
      <div className="flex justify-center m-5">
        <div className="text-white text-lg">PhotoGram</div>
      </div>
      {navItems.map((item) => (
        <a
          href={item.href}
          key={item.href}
          className="flex items-center px-4 py-2 text-sm font-medium text-white rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
        >
          <img src={item.icon} alt={item.name} className="w-6 h-6 mr-3" />
          <p className="whitespace-nowrap text-white text-xl font-sans">{item.name}</p>
        </a>
      ))}
    </nav>
  );
};

export default Sidebar;
