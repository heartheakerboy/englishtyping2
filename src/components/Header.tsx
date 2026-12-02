import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Keyboard,
  LogOut,
  LayoutDashboard,
  Zap,
  Trophy,
  User as UserIcon,
  Users,
  Award,
  Swords,
  Gamepad2,
  Target,
  Shield,
  Newspaper,
  Sparkles,
  Menu,
  GraduationCap,
  Headphones,
  Scale,
  Tag,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NotificationsBell } from "@/components/NotificationsBell";
import { useServerFn } from "@tanstack/react-start";
import { amIAdmin } from "@/lib/admin.functions";
import { TypingTestsMenu } from "@/components/TypingTestsMenu";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Header() {
  const router = useRouter();
  const { t } = useTranslation("nav");
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const adminFn = useServerFn(amIAdmin);

  useEffect(() => {
    try {
      supabase.auth.getSession().then(({ data }) => {
        setAuthed(!!data?.session);
        setEmail(data?.session?.user?.email ?? null);
        setUserId(data?.session?.user?.id ?? null);
      }).catch(() => {});
      const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
        setAuthed(!!s);
        setEmail(s?.user?.email ?? null);
        setUserId(s?.user?.id ?? null);
      });
      return () => sub?.subscription?.unsubscribe?.();
    } catch {
      /* offline or unconfigured */
    }
  }, []);

  useEffect(() => {
    if (!authed) {
      setIsAdmin(false);
      return;
    }
    adminFn()
      .then((v: any) => setIsAdmin(!!v?.isAdmin))
      .catch(() => setIsAdmin(false));
  }, [authed, adminFn]);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.navigate({ to: "/" });
  };

  const navLink =
    "hidden rounded-md px-1.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground xl:px-3 xl:text-sm lg:inline-flex";
  const navActive = {
    className:
      "hidden lg:inline-flex rounded-md px-1.5 py-1.5 text-xs font-medium text-foreground bg-surface xl:px-3 xl:text-sm",
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex items-center justify-between gap-4 px-4 md:px-6 h-16 max-w-7xl">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-primary shadow-glow transition-transform group-hover:scale-105">
            <Keyboard className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-semibold tracking-tight">
              englishtypingtest
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              .org
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {/* Desktop Navigation Links */}
          <Link to="/test" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5" />
              {t("practice")}
            </span>
          </Link>
          <div className="hidden lg:inline-flex">
            <TypingTestsMenu />
          </div>
          <Link to="/race" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5" />
              {t("race")}
            </span>
          </Link>
          <Link to="/games" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Gamepad2 className="h-3.5 w-3.5" />
              {t("games")}
            </span>
          </Link>
          <Link to="/tournaments" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5" />
              {t("tournaments")}
            </span>
          </Link>
          <Link to="/leaderboard" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="h-3.5 w-3.5" />
              {t("leaderboard")}
            </span>
          </Link>
          <Link to="/blog" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Newspaper className="h-3.5 w-3.5" />
              {t("blog")}
            </span>
          </Link>
          <Link to="/templates" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              {t("templates")}
            </span>
          </Link>
          <Link to="/pricing" className={navLink} activeProps={navActive}>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5" />
              {t("pricing")}
            </span>
          </Link>


          {/* Mobile Navigation Drawer (Hamburger Menu) */}
          <div className="inline-flex lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Toggle Menu"
                  className="px-2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] bg-background/95 backdrop-blur-md p-6"
              >
                <SheetHeader>
                  <SheetTitle className="text-left font-display text-lg font-bold text-foreground">
                    Menu Navigation
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  <Link
                    to="/test"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Zap className="h-4 w-4 text-primary" />
                    {t("practice")}
                  </Link>
                  <Link
                    to={"/ssc-cgl-typing-test" as any}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-md px-3.5 py-2 text-sm font-medium text-amber-400 transition-colors hover:bg-surface"
                  >
                    <span className="flex items-center gap-2.5">
                      <Scale className="h-4 w-4 text-amber-400" />
                      SSC CGL/CHSL DEST
                    </span>
                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-400">
                      15 MIN / 2000
                    </span>
                  </Link>
                  <Link
                    to={"/gcc-tbc-typing-test" as any}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-md px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:bg-surface"
                  >
                    <span className="flex items-center gap-2.5">
                      <GraduationCap className="h-4 w-4 text-primary" />
                      GCC-TBC (7 Min Exam)
                    </span>
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      30/40 WPM
                    </span>
                  </Link>
                  <Link
                    to={"/live-chat-typing-test" as any}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-md px-3.5 py-2 text-sm font-medium text-emerald-400 transition-colors hover:bg-surface"
                  >
                    <span className="flex items-center gap-2.5">
                      <Headphones className="h-4 w-4 text-emerald-400" />
                      Live Chat Support
                    </span>
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                      60 SEC
                    </span>
                  </Link>
                  <Link
                    to="/race"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Swords className="h-4 w-4 text-primary" />
                    {t("race")}
                  </Link>
                  <Link
                    to="/games"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Gamepad2 className="h-4 w-4 text-primary" />
                    {t("games")}
                  </Link>
                  <Link
                    to="/tournaments"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Trophy className="h-4 w-4 text-primary" />
                    {t("tournaments")}
                  </Link>
                  <Link
                    to="/leaderboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Trophy className="h-4 w-4 text-primary" />
                    {t("leaderboard")}
                  </Link>
                  <Link
                    to="/blog"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Newspaper className="h-4 w-4 text-primary" />
                    {t("blog")}
                  </Link>
                  <Link
                    to="/templates"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Sparkles className="h-4 w-4 text-primary" />
                    {t("templates")}
                  </Link>
                  <Link
                    to="/pricing"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <Tag className="h-4 w-4 text-primary" />
                    {t("pricing")}
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    <UserIcon className="h-4 w-4 text-primary" />
                    About Us
                  </Link>
                  {authed && (
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                    >
                      <LayoutDashboard className="h-4 w-4 text-primary" />
                      {t("dashboard")}
                    </Link>
                  )}
                  {authed && (
                    <Link
                      to={"/builder" as any}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                    >
                      <Sparkles className="h-4 w-4 text-primary" />
                      {t("builder")}
                    </Link>
                  )}

                  {!authed && (
                    <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border/60">
                      <Button
                        variant="outline"
                        asChild
                        className="w-full justify-center"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Link to="/auth">{t("signIn")}</Link>
                      </Button>
                      <Button
                        asChild
                        className="w-full justify-center bg-gradient-primary text-primary-foreground shadow-glow"
                        onClick={() => setMobileOpen(false)}
                      >
                        <Link to="/auth" search={{ mode: "signup" }}>
                          {t("getStarted")}
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <LanguageSwitcher />
          <ThemeToggle />
          {authed && userId && <NotificationsBell userId={userId} />}
          {authed ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <UserIcon className="h-4 w-4" />{" "}
                  <span className="hidden sm:inline">{email?.split("@")[0] ?? t("account")}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem asChild>
                  <Link to="/dashboard">
                    <LayoutDashboard className="h-4 w-4" /> {t("dashboard")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/builder">
                    <Sparkles className="h-4 w-4" /> {t("builder")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/templates/my">
                    <Sparkles className="h-4 w-4" /> My Templates
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/profile">
                    <UserIcon className="h-4 w-4" /> {t("profile")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/achievements">
                    <Award className="h-4 w-4" /> {t("achievements")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/missions">
                    <Target className="h-4 w-4" /> {t("missions")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/friends">
                    <Users className="h-4 w-4" /> {t("friends")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/leaderboard">
                    <Trophy className="h-4 w-4" /> {t("leaderboard")}
                  </Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link to={"/admin" as any}>
                      <Shield className="h-4 w-4" /> {t("admin")}
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={signOut}>
                  <LogOut className="h-4 w-4" /> {t("signOut")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
                <Link to="/auth">{t("signIn")}</Link>
              </Button>
              <Button
                size="sm"
                asChild
                className="hidden sm:inline-flex bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90"
              >
                <Link to="/auth" search={{ mode: "signup" }}>
                  {t("getStarted")}
                </Link>
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
