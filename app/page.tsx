import { Header } from "@/components/ui/Header";
import { SideHud } from "@/components/ui/SideHud";
import { SceneRequest } from "@/components/scenes/SceneRequest";
import { SceneFlagships } from "@/components/scenes/SceneFlagships";
import { SceneNetwork } from "@/components/scenes/SceneNetwork";
import { SceneLogs } from "@/components/scenes/SceneLogs";
import { SceneStack } from "@/components/scenes/SceneStack";
import { SceneDeveloper } from "@/components/scenes/SceneDeveloper";
import { SceneResponse } from "@/components/scenes/SceneResponse";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-foreground">
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 25%, rgba(61, 245, 197, 0.08), transparent 55%)",
        }}
      />
      <Header />
      <SideHud />
      <div className="relative z-10">
        <SceneRequest />
        <SceneFlagships />
        <SceneNetwork />
        <SceneLogs />
        <SceneStack />
        <SceneDeveloper />
        <SceneResponse />
      </div>
    </main>
  );
}
