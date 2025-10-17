"use client";

import { fetchCharacters, FilterOptions } from "@app/actions/characters";
import { CharacterCard, ProtalRoller } from "@app/components";
import { Character } from "@app/types";
import { useCallback, useEffect, useRef, useState } from "react";

interface PageProps {
  totalPages?: number;
  filter?: FilterOptions;
}

export function CharacterLoader(props: Readonly<PageProps>) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const page = useRef(2);
  const [hasMore, setHasMore] = useState(page.current <= (props.totalPages ?? 1));
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  const loadCharacter = useCallback(async () => {
    if (!hasMore) {
      setLoading(false);
      return;
    }
    if (loading) return;
    setLoading(true);

    try {
      const data = await fetchCharacters({ page: `${page.current}` });
      page.current += 1;
      setCharacters((prev) => [...prev, ...data.results]);
      setHasMore(page.current < (data.info.pages ?? 1));
      setLoading(false);
    } catch (error) {
      console.error("Error fetching characters:", error);
      setHasMore(false);
    }
    setLoading(false);
  }, [page, hasMore, loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting && hasMore) {
          loadCharacter();
        }
      },
      { threshold: 1.0 }
    );

    const currentRef = observerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {characters.map((c) => (
        <CharacterCard key={c.id} {...c} />
      ))}
      <div className="w-full h-20 py-2.5" ref={observerRef}>
        {loading && <ProtalRoller className="w-15 h-15 mx-auto" />}
      </div>
    </>
  );
}
