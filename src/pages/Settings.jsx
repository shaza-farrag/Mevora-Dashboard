import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/useTheme";
import { useAuth } from "../context/useAuth";
import { Button } from "../components/ui/button";
const STORAGE_KEY = "mevora_basic_settings";
const FONT_SIZES = {
  small: "14px",
  normal: "16px",
  large: "18px",
};
function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        fontSize: "normal",
        dir: "ltr",
        startPage: "/dashboard",
      };
    }
    const parsed = JSON.parse(raw);
    return {
      fontSize: FONT_SIZES[parsed.fontSize] ? parsed.fontSize : "normal",
      dir: parsed.dir === "rtl" ? "rtl" : "ltr",
      startPage: parsed.startPage || "/dashboard",
    };
  } catch {
    return {
      fontSize: "normal",
      dir: "ltr",
      startPage: "/dashboard",
    };
  }
}
function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(loadSettings);
  const isDark = theme !== "light";
  useEffect(() => {
    document.documentElement.style.fontSize = FONT_SIZES[settings.fontSize];
    document.documentElement.dir = settings.dir;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      console.warn("Failed to save settings to localStorage.");
    }
  }, [settings]);
  const handleReset = () => {
    setSettings({
      fontSize: "normal",
      dir: "ltr",
      startPage: "/dashboard",
    });
  };
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  const controlClass = isDark
    ? "rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 focus:border-[#22D3EE] focus:outline-none"
    : "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0891B2] focus:outline-none";
  const outlineBtnClass = isDark
    ? "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800 hover:text-white"
    : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100 hover:text-slate-950";
  const subCardClass = isDark
    ? "rounded-xl border border-border/70 bg-slate-950/50 p-3"
    : "rounded-xl border border-slate-200 bg-slate-50 p-3";
  return (
    <div className="mx-auto max-w-4xl space-y-4 p-4 text-foreground sm:p-6">
      <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <p
          className={`text-xs font-semibold tracking-[0.25em] uppercase ${
            isDark ? "text-[#22D3EE]" : "text-[#0891B2]"
          }`}
        >
          SETTINGS
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold">Dashboard settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account info, display preferences, and session controls.
        </p>
      </div>
      <div className="space-y-2 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="text-base font-semibold">Account session</h2>
        <div className="grid gap-3 pt-1 text-sm sm:grid-cols-3">
          <div className={subCardClass}>
            <span className="block text-xs text-muted-foreground">Name</span>
            <span className="mt-0.5 block font-medium">
              {user?.name || user?.fullName || "Admin"}
            </span>
          </div>
          <div className={subCardClass}>
            <span className="block text-xs text-muted-foreground">Email</span>
            <span className="mt-0.5 block font-medium">
              {user?.email || "Not available"}
            </span>
          </div>
          <div className={subCardClass}>
            <span className="block text-xs text-muted-foreground">Role</span>
            <span className="mt-0.5 block font-medium capitalize">
              {user?.role || "Administrator"}
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <div>
          <h2 className="text-base font-semibold">Theme mode</h2>
          <p className="mt-0.5 text-sm text-muted-foreground capitalize">
            Current mode: {isDark ? "Dark" : "Light"}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={toggleTheme}
          className={outlineBtnClass}
        >
          {isDark ? "Switch to Light" : "Switch to Dark"}
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <div>
          <h2 className="text-base font-semibold">Font size</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Adjust text scale across the entire dashboard.
          </p>
        </div>
        <select
          value={settings.fontSize}
          onChange={(e) =>
            setSettings({ ...settings, fontSize: e.target.value })
          }
          className={controlClass}
        >
          <option value="small">Small</option>
          <option value="normal">Normal</option>
          <option value="large">Large</option>
        </select>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <div>
          <h2 className="text-base font-semibold">Layout direction</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Current direction: {settings.dir.toUpperCase()}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            setSettings({
              ...settings,
              dir: settings.dir === "ltr" ? "rtl" : "ltr",
            })
          }
          className={outlineBtnClass}
        >
          {settings.dir === "ltr" ? "Switch to RTL" : "Switch to LTR"}
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <div>
          <h2 className="text-base font-semibold">Default start page</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Saved preference: {settings.startPage}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={settings.startPage}
            onChange={(e) =>
              setSettings({ ...settings, startPage: e.target.value })
            }
            className={controlClass}
          >
            <option value="/dashboard">Dashboard</option>
            <option value="/products">Products</option>
            <option value="/orders">Orders</option>
            <option value="/users">Users</option>
          </select>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate(settings.startPage)}
            className={outlineBtnClass}
          >
            Go
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleReset}
          className={outlineBtnClass}
        >
          Reset defaults
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleLogout}
          className={
            isDark
              ? "border-rose-500/40 bg-rose-950/40 text-rose-200 hover:bg-rose-900/60 hover:text-white"
              : "border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 hover:text-rose-900"
          }
        >
          Logout
        </Button>
      </div>
    </div>
  );
}
export default Settings;

