import { BookHeart } from "lucide-react";

export function Header() {
  return (
    <header className="py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BookHeart className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold font-headline text-foreground">
            MoodLog
          </h1>
          <p className="mt-1 text-muted-foreground">
            Your daily emotional companion.
          </p>
        </div>
      </div>
    </header>
  );
}
