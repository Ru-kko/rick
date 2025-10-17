import { Character } from "@app/types";
import Link from "next/link";
import styles from "./css/CharacterCard.module.css";

export function CharacterCard(c: Character) { 
  return (
    <Link
      href={`/c/${c.id}`}
      className={`${styles.card} w-[300px] h-[500px] relative rounded-2xl overflow-visible`}
    >
      <div
        className={`${styles.overlay} absolute left-0 top-0 w-full h-full rounded-2xl overflow-clip`}
      >
        <img
          src={c.image}
          alt={c.name}
          className={`${styles.image} w-full h-full object-cover rounded-2xl absolute left-0 top-0`}
        />
      </div>
      <div className={`${styles.info} absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-2xl text-white`}>
        <h2 className="text-lg font-bold">{c.name}</h2>
        <p className="text-sm font-semibold">
          {c.species} -{" "}
          <span
            className={`${
              c.status === "Alive"
                ? "text-green-500"
                : c.status === "Dead"
                ? "text-red-500"
                : "text-gray-500"
            }`}
          >
            {c.status}
          </span>
        </p>
      </div>
    </Link>
  );
}
