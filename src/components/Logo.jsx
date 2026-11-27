import Link from "next/link";
import { Boxes } from "lucide-react";

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label="EquipBridge home"
      className="inline-flex items-center gap-3"
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
        <Boxes size={25} strokeWidth={1.8} />
      </span>

      <span className="text-xl font-extrabold tracking-tight">
        EquipBridge<span className="text-amber-500">.</span>
      </span>
    </Link>
  );
};

export default Logo;
