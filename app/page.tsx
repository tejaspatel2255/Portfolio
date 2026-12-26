import { Header } from "@/components/ui/Header";
import { SideHud } from "@/components/ui/SideHud";
import { SystemCanvasLoader } from "@/components/canvas/SystemCanvasLoader";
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:text-black focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:font-semibold"
      >
        Skip to content
      </a>
      <SystemCanvasLoader />
      <Header />
      <SideHud />
      <div id="main-content" className="relative z-10">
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
