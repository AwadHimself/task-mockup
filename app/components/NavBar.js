import Image from "next/image";
import Navigation from "./Navigation";

function NavBar() {
  return (
    <div className="shadow-[0_0_52px_-24px_rgba(0,0,0,0.25)] rounded-t-2xl bg-white">
      <div className="w-[83.33%] h-24 mx-auto py-5 flex items-center justify-between  ">
        <div className="flex items-center gap-10">
          <Image src="/logo.png" width={66} height={51} alt="logo" />
          <Navigation />
        </div>
        <div className="hidden md:flex items-center gap-4 ">
          <img className="h-[24px] w-[24px]" src="/bag.png" alt="" />
          <img className="h-[24px] w-[24px]" src="/ring.png" alt="" />
          <img className="h-[24px] w-[24px]" src="/heart.png" alt="" />
          <p className="flex gap-0.5 items-center font-medium">
            EN <img src="/arrowDown.png" alt="" />{" "}
          </p>
          <div className="flex gap-0.5 items-center font-medium">
            <img src="/profile.png" alt="" />{" "}
            <img src="/arrowDown.png" alt="" />{" "}
          </div>
        </div>
        <img src="/Group.png" className="block md:hidden" alt="" />
      </div>
    </div>
  );
}

export default NavBar;
