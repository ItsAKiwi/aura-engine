import { HeroCard, StatsCard, ProfileCard, MiniStats } from '../components/cards';
import { MemoryFeed } from '../components/sections/MemoryFeed';
import { QuestBoard } from '../components/sections/QuestBoard';
import { ActivityFeed } from '../components/sections/ActivityFeed';
import { ComposeSection } from '../components/sections/ComposeSection';

export function DashboardView() {
  return (
    <div className="space-y-5">
      {/* Row 1: Stats + Hero + Profile */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <StatsCard />
        <div className="md:col-span-2">
          <HeroCard />
        </div>
        <ProfileCard />
      </div>

      {/* Row 2: Compose + Quests + Activity */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="md:col-span-2">
          <ComposeSection />
        </div>
        <div className="md:row-span-2">
          <QuestBoard />
        </div>
        <ActivityFeed />
      </div>

      {/* Row 3: Mini Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <MiniStats />
      </div>

      {/* Row 4: Memory Feed */}
      <MemoryFeed />
    </div>
  );
}
