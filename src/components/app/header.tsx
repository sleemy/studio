import { Combine } from "lucide-react";

export function Header() {
  return (
    <header className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
      <div className="flex items-center gap-4">
        <div className="rounded-full bg-primary p-4 text-primary-foreground shadow-lg">
          <Combine className="h-10 w-10" />
        </div>
        <h1 className="font-headline text-5xl font-bold tracking-tighter text-foreground sm:text-6xl md:text-7xl">
          Float ID Mapper
        </h1>
      </div>
      <p className="max-w-2xl text-lg text-muted-foreground">
        A tool to generate, look up, and verify unique, deterministic identifiers for floating-point numbers.
      </p>
    </header>
  );
}
