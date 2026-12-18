import {
  Book,
  Globe,
  Home,
  LayoutDashboard,
  Plus,
  Settings,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";

const Navbar = () => {
  return (
    <nav>
      <ul className="flex justify-between pt-6">
        <li className="">
          <Link href="/" className="flex flex-col items-center">
            <Book></Book>
            booker
          </Link>
        </li>
        <li className="flex gap-4">
          <Link
            href="/"
            className="flex flex-col items-center text-md hover:text-rose-500"
          >
            <Home></Home>
            Home
          </Link>
          <Link
            href="/dashboard "
            className="flex flex-col items-center text-md hover:text-rose-500"
          >
            <LayoutDashboard></LayoutDashboard>
            Dashboard
          </Link>
          <Link
            href="/explore"
            className="flex flex-col items-center text-md hover:text-rose-500"
          >
            <Globe></Globe>
            Explore
          </Link>

          <Link
            href="/create"
            className="flex flex-col items-center text-md hover:text-rose-500"
          >
            <Plus></Plus>
            Plus
          </Link>
          <Link
            href="/settings"
            className="flex flex-col items-center text-shadow-md hover:text-rose-500"
          >
            <Settings></Settings>
            Settings
          </Link>
        </li>
        <li className="flex gap-3">
          <Link href="/sign-in">
            <Button variant={"outline"} className="rounded-sm">Login</Button>
          </Link>
          <Link href="/sign-up">
          <Button>

            Sign Up
          </Button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
