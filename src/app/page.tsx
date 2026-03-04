import { MindVaultGame } from "@/components/jeopardy/MindVaultGame";

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4 bg-gradient-to-b from-background to-background/50">
      <div className="max-w-7xl mx-auto">
        <MindVaultGame />
      </div>
    </main>
  );
}