import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  Leaf,
  Flame,
  Timer,
  CheckCircle2,
  Plus,
  Settings,
  BarChart3,
  Menu,
  Home,
  Target,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Sidebar } from "@/components/ui/sidebar";
import { BottomNav } from "@/components/ui/bottom-nav";
import { EmptyState } from "@/components/ui/empty-state";
import { Loading, SkeletonCard } from "@/components/ui/loading";
import { ErrorState } from "@/components/ui/error-state";
import { TreeWidget } from "@/components/ui/tree-widget";
import { Chart } from "@/components/ui/chart";
import type { TreeStage } from "@/types";

export default function DesignSystemPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [navActive, setNavActive] = useState("garden");
  const [treeStage, setTreeStage] = useState<TreeStage>("sprout");

  const toggleDark = () => {
    setDarkMode((prev) => !prev);
    document.documentElement.classList.toggle("dark");
  };

  const sidebarItems = [
    { id: "garden", label: "Garden", icon: <Leaf className="w-5 h-5" /> },
    { id: "habits", label: "Habits", icon: <CheckCircle2 className="w-5 h-5" />, badge: "5" },
    { id: "focus", label: "Focus", icon: <Timer className="w-5 h-5" /> },
    { id: "analytics", label: "Analytics", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ];

  const navItems = [
    { id: "garden", label: "Garden", icon: <Home className="w-5 h-5" /> },
    { id: "habits", label: "Habits", icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: "focus", label: "Focus", icon: <Target className="w-5 h-5" /> },
    { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> },
  ];

  const chartData = [
    { label: "Mon", value: 80 },
    { label: "Tue", value: 95 },
    { label: "Wed", value: 70 },
    { label: "Thu", value: 100 },
    { label: "Fri", value: 60 },
    { label: "Sat", value: 85 },
    { label: "Sun", value: 90 },
  ];

  return (
    <div className="min-h-screen bg-background text-onSurface">
      <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-glass border-b border-outline/10">
        <div className="flex items-center justify-between px-4 h-14 max-w-6xl mx-auto">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <h1 className="text-headline-sm font-semibold">Zenith — Design System</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={toggleDark}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex max-w-6xl mx-auto">
        <aside className="hidden md:block w-64 shrink-0 border-r border-outline/10 min-h-[calc(100vh-56px)]">
          <Sidebar
            items={sidebarItems}
            activeItem={navActive}
            onItemClick={(item) => setNavActive(item.id)}
            header={
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-label-sm font-bold">
                  Z
                </div>
                <span className="text-label-md text-onSurface">Zenith System</span>
              </div>
            }
          />
        </aside>

        <main className="flex-1 p-4 md:p-6 space-y-8 pb-20 md:pb-6 overflow-y-auto">
          {/* Colors Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Colors</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { name: "Primary", class: "bg-primary" },
                { name: "Primary Container", class: "bg-primary/20" },
                { name: "Secondary", class: "bg-secondary" },
                { name: "Secondary Container", class: "bg-secondary/20" },
                { name: "Tertiary", class: "bg-tertiary" },
                { name: "Surface", class: "bg-surface border border-outline/20" },
                { name: "Surface Container", class: "bg-surface-container" },
                { name: "Surface High", class: "bg-surface-container-high" },
                { name: "Destructive", class: "bg-destructive" },
                { name: "Background", class: "bg-background border border-outline/20" },
              ].map((c) => (
                <div key={c.name} className="flex flex-col items-center gap-2">
                  <div className={`w-full h-16 rounded-xl ${c.class}`} />
                  <span className="text-label-sm text-onSurfaceVariant">{c.name}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Typography Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Typography</h2>
            <div className="space-y-2">
              <p className="text-display">Display — The quick brown fox</p>
              <p className="text-headline-lg">Headline LG — The quick brown fox</p>
              <p className="text-headline-md">Headline MD — The quick brown fox</p>
              <p className="text-headline-sm">Headline SM — The quick brown fox</p>
              <p className="text-body-lg">Body LG — The quick brown fox jumps over the lazy dog. Habit tracking brings peace.</p>
              <p className="text-body-md">Body MD — The quick brown fox jumps over the lazy dog. Habit tracking brings peace.</p>
              <p className="text-body-sm">Body SM — The quick brown fox jumps over the lazy dog.</p>
              <p className="text-label-md">LABEL MD — UPPERCASE WITH WIDE TRACKING</p>
              <p className="text-label-sm">LABEL SM — SMALL LABEL TEXT</p>
            </div>
          </section>

          {/* Spacing & Radius Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Spacing & Radius</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "sm", size: "4px", class: "w-4" },
                { name: "md", size: "8px", class: "w-8" },
                { name: "lg", size: "12px", class: "w-12" },
                { name: "xl", size: "16px", class: "w-16" },
              ].map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <div className={`h-8 ${s.class} rounded bg-primary/30`} />
                  <div className="text-body-sm text-onSurfaceVariant">
                    <span className="font-medium">{s.name}</span> — {s.size}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Buttons Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Buttons</h2>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="tertiary">Tertiary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="flex flex-wrap gap-3 mt-3">
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="md">Medium</Button>
              <Button variant="primary" size="lg">Large</Button>
              <Button variant="primary" disabled>Disabled</Button>
            </div>
          </section>

          {/* Inputs Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Inputs</h2>
            <div className="max-w-sm space-y-4">
              <Input label="Habit Name" placeholder="e.g. Morning Journal" />
              <Input label="Email" type="email" placeholder="hello@example.com" />
              <Input label="Error State" placeholder="Something went wrong" error="This field is required" />
            </div>
          </section>

          {/* Cards Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Cards</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card variant="default">
                <CardHeader>
                  <CardTitle>Default Card</CardTitle>
                  <CardDescription>Standard elevated surface</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-body-md text-onSurfaceVariant">Your habit completion rate is 85% this week. Keep it up!</p>
                </CardContent>
              </Card>
              <Card variant="glass">
                <CardHeader>
                  <CardTitle>Glass Card</CardTitle>
                  <CardDescription>Frosted glass effect</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-body-md text-onSurfaceVariant">Meditation sessions completed: 4 of 7 this week.</p>
                </CardContent>
              </Card>
              <Card variant="outlined">
                <CardHeader>
                  <CardTitle>Outlined Card</CardTitle>
                  <CardDescription>Subtle border style</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-body-md text-onSurfaceVariant">Your tree is in the sapling stage. 3 more days to bloom!</p>
                </CardContent>
              </Card>
              <Card variant="elevated">
                <CardHeader>
                  <CardTitle>Elevated Card</CardTitle>
                  <CardDescription>Higher shadow depth</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-body-md text-onSurfaceVariant">Focus sessions this week: 6 hours 30 minutes.</p>
                </CardContent>
              </Card>
            </div>
            <div className="mt-4">
              <Card asMotion>
                <CardHeader>
                  <CardTitle>Interactive Card</CardTitle>
                  <CardDescription>Hover and tap for motion feedback</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-body-md text-onSurfaceVariant">This card responds to interactions with spring animations.</p>
                </CardContent>
                <CardFooter>
                  <Badge variant="primary">Interactive</Badge>
                  <Badge variant="secondary">Animated</Badge>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* Badges Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Badges</h2>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="tertiary">Tertiary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </section>

          {/* Progress Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Progress</h2>
            <div className="max-w-md space-y-4">
              <Progress value={75} showValue />
              <Progress value={45} showValue indicatorClassName="bg-secondary" />
              <Progress value={90} showValue indicatorClassName="bg-emerald-500" />
            </div>
          </section>

          {/* Dialog Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Dialog</h2>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="primary">Open Dialog</Button>
              </DialogTrigger>
              <AnimatePresence>
                {dialogOpen && (
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Completion</DialogTitle>
                      <DialogDescription>
                        Mark "Morning Journal" as complete for today? This will add 15 growth points to your tree.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                      <Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancel</Button>
                      <Button variant="primary" onClick={() => setDialogOpen(false)}>Confirm</Button>
                    </DialogFooter>
                  </DialogContent>
                )}
              </AnimatePresence>
            </Dialog>
          </section>

          {/* Tree Widget Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Tree Widget</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {(["seed", "sprout", "sapling", "young", "mature", "blooming"] as TreeStage[]).map((s) => (
                <TreeWidget
                  key={s}
                  stage={s}
                  healthScore={s === "seed" ? 30 : s === "sprout" ? 45 : s === "sapling" ? 60 : s === "young" ? 75 : s === "mature" ? 88 : 95}
                  growthScore={s === "seed" ? 10 : s === "sprout" ? 25 : s === "sapling" ? 45 : s === "young" ? 60 : s === "mature" ? 80 : 100}
                  decayScore={s === "seed" ? 5 : s === "sprout" ? 3 : 0}
                />
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <Button size="sm" onClick={() => setTreeStage("seed")}>Seed</Button>
              <Button size="sm" variant="secondary" onClick={() => setTreeStage("sapling")}>Sapling</Button>
              <Button size="sm" variant="tertiary" onClick={() => setTreeStage("blooming")}>Blooming</Button>
            </div>
          </section>

          {/* Chart Section */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Charts</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Completion (Bar)</CardTitle>
                  <CardDescription>Habit completion rate per day</CardDescription>
                </CardHeader>
                <CardContent>
                  <Chart data={chartData} height={180} title="" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Trend (Line)</CardTitle>
                  <CardDescription>Growth trajectory over 7 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <Chart data={chartData} height={180} title="" type="line" />
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Empty / Loading / Error States */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Empty, Loading & Error States</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-0">
                  <EmptyState
                    icon={<Leaf className="w-12 h-12" />}
                    title="No habits yet"
                    description="Create your first habit to start growing your garden."
                    action={{ label: "Create Habit", onClick: () => {} }}
                  />
                </CardContent>
              </Card>
              <Card>
                <CardContent>
                  <Loading size="md" label="Loading your garden..." />
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-0">
                  <ErrorState onRetry={() => {}} />
                </CardContent>
              </Card>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <SkeletonCard lines={2} />
              <SkeletonCard lines={3} />
              <SkeletonCard lines={4} />
            </div>
          </section>

          {/* Spacing tokens reference */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4">Spacing Tokens</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { token: "--spacing-xs", value: "4px", h: "h-1" },
                { token: "--spacing-sm", value: "8px", h: "h-2" },
                { token: "--spacing-md", value: "16px", h: "h-4" },
                { token: "--spacing-lg", value: "24px", h: "h-6" },
              ].map((s) => (
                <div key={s.token} className="flex flex-col gap-1">
                  <div className={`w-full ${s.h} rounded bg-primary/20`} />
                  <span className="text-label-sm text-onSurfaceVariant">{s.token}</span>
                  <span className="text-body-sm text-onSurfaceVariant/60">{s.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Shadow tokens reference */}
          <section>
            <h2 className="text-headline-md text-onSurface mb-4 box-decoration-clone">Shadow Tokens</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { name: "Card", class: "shadow-card" },
                { name: "Elevated", class: "shadow-elevated" },
                { name: "Dialog", class: "shadow-dialog" },
                { name: "Glass", class: "shadow-glass" },
              ].map((s) => (
                <div key={s.name} className={`h-24 rounded-xl bg-card flex items-center justify-center ${s.class}`}>
                  <span className="text-label-sm text-onSurfaceVariant">{s.name}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Bottom Navigation (mobile) */}
      <div className="md:hidden">
        <BottomNav items={navItems} activeItem={navActive} onItemClick={(item) => setNavActive(item.id)} />
      </div>
    </div>
  );
}
