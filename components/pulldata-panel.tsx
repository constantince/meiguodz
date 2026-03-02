"use client";

import { useState, useEffect, useCallback } from "react";
import { Play, Square, RotateCcw, RefreshCw, Database, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { US_STATES } from "@/lib/address-data";
import { cn } from "@/lib/utils";

const DEFAULT_API_KEY = "FKgyIuKfos@B9!Gwg$";

// 任务支持的州（排除夏威夷）
const TASK_STATES = US_STATES.filter((s) => s.value !== "HI");

interface TaskStatus {
  isRunning: boolean;
  currentStateIndex: number;
  completedStates: number;
  totalStates: number;
  addressesPerState: number;
  intervalSeconds?: number;
  stateCodes?: string[];
  currentState: string | null;
  nextState: string | null;
  progress: string;
  remaining: number;
}

interface ApiResponse {
  success: boolean;
  message?: string;
  status?: TaskStatus;
  error?: string;
}

const TASK_API = "/api/generate/task";

const buildUrl = (action: string, params: Record<string, string>) => {
  const search = new URLSearchParams({ action, ...params });
  return `${TASK_API}?${search.toString()}`;
};

export function PulldataPanel() {
  const [key, setKey] = useState(DEFAULT_API_KEY);
  const [number, setNumber] = useState("1");
  const [intervalSeconds, setIntervalSeconds] = useState("10");
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [force, setForce] = useState(false);
  const [status, setStatus] = useState<TaskStatus | null>(null);
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!key.trim()) return;
    try {
      const res = await fetch(buildUrl("status", { key: key.trim() }));
      const data: ApiResponse = await res.json();
      if (data.success && data.status) {
        setStatus(data.status);
      }
    } catch {
      setMessage({ type: "error", text: "获取状态失败" });
    }
  }, [key]);

  const handleAction = async (action: string) => {
    if (!key.trim()) {
      setMessage({ type: "error", text: "请填写 API Key" });
      return;
    }
    setLoading(action);
    setMessage(null);
    try {
      const params: Record<string, string> = { key: key.trim() };
      if (action === "start") {
        if (number) params.number = number;
        if (intervalSeconds) params.interval = intervalSeconds;
        if (selectedStates.length > 0) params.states = selectedStates.join(",");
        if (force) params.force = "1";
      }
      const res = await fetch(buildUrl(action, params));
      const data: ApiResponse = await res.json();

      if (data.success) {
        setMessage({ type: "success", text: data.message ?? "操作成功" });
        await fetchStatus();
      } else {
        setMessage({ type: "error", text: data.error ?? data.message ?? "操作失败" });
        if (data.status) setStatus(data.status);
      }
    } catch {
      setMessage({ type: "error", text: "请求失败" });
    } finally {
      setLoading(null);
    }
  };

  const handleStart = (e: React.MouseEvent) => {
    e.preventDefault();
    void handleAction("start");
  };
  const handleStop = (e: React.MouseEvent) => {
    e.preventDefault();
    void handleAction("stop");
  };
  const handleReset = (e: React.MouseEvent) => {
    e.preventDefault();
    void handleAction("reset");
  };
  const handleRefresh = (e: React.MouseEvent) => {
    e.preventDefault();
    void fetchStatus();
  };

  // 仅手动点击刷新时获取状态，不再自动轮询

  const progressPercent =
    status && status.totalStates > 0
      ? Math.round((status.completedStates / status.totalStates) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <Card className="border-border bg-card shadow-md">
        <div className="h-1.5 bg-primary w-full rounded-t-xl" />
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Database className="size-5" />
            任务控制
          </CardTitle>
          <CardDescription>
            管理地址拉取定时任务，需填写正确的 API Key 方可执行
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="key">API Key *</Label>
              <Input
                id="key"
                type="password"
                placeholder="输入 API Key"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                autoComplete="off"
                aria-label="API Key"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="number">每州地址数量</Label>
              <Input
                id="number"
                type="number"
                min={1}
                max={100}
                placeholder="1"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                aria-label="每州地址数量"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="interval">间隔时间（秒）</Label>
              <Input
                id="interval"
                type="number"
                min={10}
                max={86400}
                placeholder="10"
                value={intervalSeconds}
                onChange={(e) => setIntervalSeconds(e.target.value)}
                aria-label="每州完成后的间隔秒数"
              />
              <p className="text-xs text-muted-foreground">
                每州获取足够条数后，等待此秒数再处理下一州
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label>指定州（可选）</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full justify-between h-12 text-base font-normal",
                      selectedStates.length === 0 && "text-muted-foreground"
                    )}
                    aria-label="选择要处理的州"
                  >
                    <span>
                      {selectedStates.length === 0
                        ? "全部 49 州"
                        : selectedStates.length <= 8
                          ? `已选 ${selectedStates.length} 州：${selectedStates.join(", ")}`
                          : `已选 ${selectedStates.length} 州`}
                    </span>
                    <ChevronDown className="size-4 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[320px] p-0" align="start">
                  <div className="flex items-center justify-between border-b px-3 py-2">
                    <span className="text-sm font-medium">选择州</span>
                    <div className="flex gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => setSelectedStates(TASK_STATES.map((s) => s.value))}
                      >
                        全选
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => setSelectedStates([])}
                      >
                        清空
                      </Button>
                    </div>
                  </div>
                  <div className="max-h-[280px] overflow-y-auto p-2">
                    <div className="grid grid-cols-2 gap-1">
                      {TASK_STATES.map((state) => (
                        <label
                          key={state.value}
                          className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-accent cursor-pointer text-sm"
                        >
                          <Checkbox
                            checked={selectedStates.includes(state.value)}
                            onCheckedChange={(checked) => {
                              setSelectedStates((prev) =>
                                checked
                                  ? [...prev, state.value]
                                  : prev.filter((v) => v !== state.value)
                              );
                            }}
                          />
                          <span>
                            {state.value} {state.labelZh}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground px-3 py-2 border-t">
                    留空表示处理全部 49 州
                  </p>
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex items-end gap-2 sm:col-span-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="force"
                  checked={force}
                  onCheckedChange={(checked) => setForce(checked === true)}
                  aria-label="强制重启"
                />
                <Label
                  htmlFor="force"
                  className="text-sm font-normal cursor-pointer"
                >
                  强制重启（停止当前任务后重新开始）
                </Label>
              </div>
            </div>
          </div>

          {(message || loading) && (
            <div
              className={`rounded-md px-4 py-3 text-sm ${
                loading
                  ? "bg-muted text-muted-foreground"
                  : message?.type === "success"
                    ? "bg-green-500/10 text-green-700 dark:text-green-400"
                    : "bg-destructive/10 text-destructive"
              }`}
            >
              {loading ? "请求中..." : message?.text ?? ""}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              onClick={handleStart}
              disabled={loading !== null}
              aria-label="启动任务"
            >
              {loading === "start" ? (
                <RefreshCw className="size-4 animate-spin" />
              ) : (
                <Play className="size-4" />
              )}
              启动
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleStop}
              disabled={loading !== null}
              aria-label="停止任务"
            >
              {loading === "stop" ? (
                <RefreshCw className="size-4 animate-spin" />
              ) : (
                <Square className="size-4" />
              )}
              停止
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={loading !== null}
              aria-label="重置任务"
            >
              {loading === "reset" ? (
                <RefreshCw className="size-4 animate-spin" />
              ) : (
                <RotateCcw className="size-4" />
              )}
              重置
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleRefresh}
              disabled={loading !== null}
              aria-label="刷新状态"
            >
              <RefreshCw className="size-4" />
              刷新状态
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border bg-card shadow-md">
        <CardHeader>
          <CardTitle>任务状态</CardTitle>
          <CardDescription>
            {status
              ? status.isRunning
                ? "任务运行中"
                : "任务已停止"
              : "点击「刷新状态」获取"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {status ? (
            <>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">进度</span>
                  <span className="font-medium">
                    {status.progress} ({progressPercent}%)
                  </span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">运行状态</dt>
                  <dd>
                    <span
                      className={
                        status.isRunning
                          ? "text-green-600 dark:text-green-400"
                          : "text-muted-foreground"
                      }
                    >
                      {status.isRunning ? "运行中" : "已停止"}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">每州数量</dt>
                  <dd>{status.addressesPerState}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">间隔时间</dt>
                  <dd>{status.intervalSeconds ?? 600} 秒</dd>
                </div>
                {status.stateCodes && status.stateCodes.length < 49 && (
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">指定州</dt>
                    <dd className="text-xs mt-1">{status.stateCodes.join(", ")}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-muted-foreground">当前州</dt>
                  <dd>{status.currentState ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">下一州</dt>
                  <dd>{status.nextState ?? "-"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">剩余</dt>
                  <dd>{status.remaining} 个州</dd>
                </div>
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">暂无状态数据</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
