import { fetchCharacters } from "@app/actions/characters";
import { CharacterCard } from "@app/components";
import { CharacterLoader } from "@app/partials";

interface PageProps {
  searchParams?: Promise<{ search?: string }>;
}

export default async function Home({ searchParams }: Readonly<PageProps>) {
  const searchQuery = (await searchParams)?.search;
  const filter = searchQuery ? { name: searchQuery } : undefined;

  const data = await fetchCharacters(filter); 

  return <div className="w-full p-4 flex flex-wrap gap-4 justify-between items-start">
    {data.results?.map(c => <CharacterCard key={c.id} {...c} />)}
    <CharacterLoader totalPages={data.info?.pages} />
  </div>;
}
