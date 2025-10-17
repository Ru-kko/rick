import { fetchCharacterById } from "@app/actions/characters";
import ErrorPage from "../../Error";

interface CharacterPageProps {
  params: Promise<{ id: string }>;
}

export default async function CharacterPage({ params }: CharacterPageProps) {
  const id = (await params).id;

  try {
    const character = await fetchCharacterById(Number(id));

    return (
      <>
        <title>{character.name}</title>
        <div
          className="w-[90vw] md:w-[60vw] min-h-[80vh] grid grid-cols-1 xl:grid-cols-[600px_auto] grid-rows-[auto_auto] xl:grid-rows-1 gap-4"
        >
          <img
            src={character.image}
            alt={character.name}
            className="xl:h-full xl:w-[600px] w-full h-[600px] object-cover border-b-4 border-kobi xl:border-b-0 xl:border-r-4"
          />
          <div className=" w-full p-4 flex flex-col ">
            <h1 className="text-5xl font-extrabold text-foreground">
              {character.name}
            </h1>
            <div className="m-4 rounded-md bg-moonstone p-2 flex flex-col gap-2">
              <p className="text-2xl font-bold text-foreground">
                Status:{" "}
                <span
                  className={
                    character.status === "Alive"
                      ? "text-green-500"
                      : character.status === "Dead"
                      ? "text-red-500"
                      : "text-gray-500"
                  }
                >
                  {character.status}
                </span>
              </p>
              <p className="text-xl font-bold text-foreground">
                Gender: <span className="font-medium">{character.gender}</span>
              </p>
              <p className="text-xl font-bold text-foreground">
                Species:{" "}
                <span className="font-medium">{character.species}</span>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  } catch (error) {
    console.error("Error fetching character:", error);
    return <ErrorPage />;
  }
}
