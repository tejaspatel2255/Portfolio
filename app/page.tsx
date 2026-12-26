import { Header } from "@/components/ui/Header";
import { SystemCanvas } from "@/components/canvas/SystemCanvas";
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
      <SystemCanvas />
      <Header />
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
