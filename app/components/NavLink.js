import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

function NavLink({ icon, to }) {
  return (
    <Link href="#" className="flex items-center gap-[4px] ">
      <img src={`${icon}`} className="w-[20px] h-[20px]" alt="" />
      <span className="text-[14px] font-normal text-[#8A8A8A] cursor-pointer hover:text-black ">
        {to}
      </span>
    </Link>
  );
}

export default NavLink;
