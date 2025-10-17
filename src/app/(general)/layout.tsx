import { Navigation } from "@app/components";

export default function GeneralLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navigation />
      <main className="min-h-screen md:w-dvw p-4 bg-background">
        <section className="rounded-4xl w-[90vw] md:w-[60vw] mx-auto mt-20 min-h-[80vh] bg-yankees-blue shadow overflow-hidden">
          {children}
        </section>
      </main>
    </>
  );
}
