import Link from "next/link";
import { RickAndMorty } from "./icons";

export function Navigation({ transparent }: { transparent?: boolean }) {
  return (
    <nav
      className={`${
        transparent ? "bg-transparent" : "bg-yankees-blue"
      } w-full flex z-10 flex-row items-center justify-center py-2 px-8 fixed top-0 left-0 m-0 transition-background duration-500`}
    >
      <Link href="/">
        <RickAndMorty
          className={`${transparent ? "h-25" : "h-8"} transition-all duration-500 my-2`}
          background={transparent ? "fill-android" : "fill-transparent"}
          foreground={transparent ? "fill-moonstone" : "fill-foreground"}
          border={transparent ? "stroke-yankees-blue" : "stroke-background"}
        />
      </Link>
    </nav>
  );
}
