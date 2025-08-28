import { FaArrowDown } from "react-icons/fa6";
import profile from "../assets/profile.jpg";
import Noise from "./Noise";

export default function Hero() {
  return (
    <header className="relative min-h-screen z-0 p-20 ">
      <div className="relative z-10 grid gap-4 grid-cols-4">
        <div className="min-h-[100px] col-span-3">
          <div className="text-9xl flex-col font-semibold">
            SOFTWARE <span className="flex">DEVELOPER</span>
          </div>
        </div>

        <div className="min-h-[100px] row-span-4">
          <div>
            <img src={profile} alt="profile" className="flex w-[600px]" />
          </div>
        </div>

        <div className="min-h-[50px] col-span-3">
          <div className="text-2xl">- FULL STACK CAPABLE</div>
        </div>

        <div className="min-h-[100px] col-span-3"></div>
        <div className="min-h-[100px] col-span-3"></div>

        <div className="min-h-[100px] col-span-2"></div>

        <div className="min-h-[100px] col-span-2 row-span-3">
          <div className="text-9xl font-semibold text-right mt-5">
            ARUNA <span>WIJESINGHE</span>
          </div>
        </div>

        <div className="min-h-[100px] col-span-2"></div>

        <div className="min-h-[100px] col-span-2">
          <div className="flex w-2">
            <div className="text-center">
              <FaArrowDown />
              <div>SCROLL</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
