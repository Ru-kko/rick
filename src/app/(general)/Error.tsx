export const metadata = {
  title: "Error",
  description: "Error page",
};

export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8">
      <h1 className="text-4xl font-bold text-foreground">Not Found</h1>
    </div>
  );
}
