import { Banner } from "@app/partials";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Banner />
      <main className="min-h-screen md:w-dvw p-4 bg-background">
        <section className="w-[90vw] md:w-[70vw] mx-auto mt-20 min-h-[80vh] bg-yankees-blue shadow rounded-4xl">
          {children}
        </section>
      </main>
    </>
  );
}
