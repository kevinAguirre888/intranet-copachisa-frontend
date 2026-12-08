import { Avatar } from "@heroui/react";
import { Link } from "react-router";
import logoCopachisa from "@/assets/images/logo-copachisa-simbolo-blanco.png";

const HomeHeader = () => {
  return (
    <header className="bg-[#25282A]">
      <div className="mx-auto flex h-22 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Ir al inicio">
          <img
            src={logoCopachisa}
            alt="Copachisa"
            className="h-16 w-auto"
          />
        </Link>

        <Avatar size="md" aria-label="Perfil de usuario FH">
          <Avatar.Fallback className="border-none bg-gradient-to-br from-amber-400 to-purple-600 font-bold text-white">
            FH
          </Avatar.Fallback>
        </Avatar>
      </div>
    </header>
  );
};

export default HomeHeader;