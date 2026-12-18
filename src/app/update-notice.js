/* Wordlight User-Choice Update Banner & Version Card (Settings Center) */
const { WlUpdateBanner, WlUpdateCard, useWlUpdateStatus } = (() => {
  const { createElement: h, useEffect, useState, useCallback } = va;
  const currentVersion =
    (typeof chrome !== "undefined" && chrome.runtime?.getManifest?.().version) ||
    (typeof Gx === "string" && Gx) ||
    "1.0.0";
  const FALLBACK_RELEASES = "https://github.com/HFUT-zhengjiahao/wordlight-extension/releases";

  function formatTime(ts) {
    if (!ts) return "尚未检查";
    try {
      const d = new Date(ts);
      const pad = n => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    } catch {
      return "刚刚";
    }
  }

  function useWlUpdateStatus(notify) {
    const [state, setState] = useState({
      currentVersion,
      latestVersion: "",
      title: "",
      releaseUrl: FALLBACK_RELEASES + "/latest",
      downloadUrl: FALLBACK_RELEASES + "/latest",
      assetName: "",
      notes: [],
      checkedAt: 0,
      hasUpdate: false,
      dismissed: false,
      shouldNotify: false,
      error: "",
    });
    const [checking, setChecking] = useState(false);

    useEffect(() => {
      if (!zl) return;
      _e({ type: "update:status" })
        .then(data => data && setState(data))
        .catch(() => {});
    }, []);

    const checkNow = useCallback(async () => {
      if (!zl) {
        notify?.("请在 Chrome 扩展环境中使用检查更新");
        return;
      }
      setChecking(true);
      try {
        const data = await _e({ type: "update:check" });
        if (data) setState(data);
        if (data?.error) {
          notify?.(data.error);
        } else if (data?.hasUpdate) {
          notify?.(`发现新版本 v${data.latestVersion}，可自行决定是否更新`);
        } else {
          notify?.(`当前已是最新版本 v${data?.currentVersion || currentVersion}`);
        }
      } catch (err) {
        notify?.(err?.message || "检查更新失败，请稍后重试");
      } finally {
        setChecking(false);
      }
    }, [notify]);

    const dismiss = useCallback(async version => {
      const target = version || state.latestVersion;
      if (!target) return;
      setState(prev => ({ ...prev, dismissedVersion: target, dismissed: true, shouldNotify: false }));
      if (!zl) return;
      try {
        const data = await _e({ type: "update:dismiss", version: target });
        if (data) setState(data);
        notify?.(`已暂不提醒 v${target}，后续有更新版本时会再次通知`);
      } catch {}
    }, [state.latestVersion, notify]);

    return { state, checking, checkNow, dismiss };
  }

  function WlUpdateBanner({ update, onOpenAbout }) {
    const { state, dismiss } = update;
    if (!state?.shouldNotify) return null;
    const hasZip = Boolean(state.assetName && state.downloadUrl && state.downloadUrl !== state.releaseUrl);
    return h(
      "section",
      { className: "wc-update-banner", role: "region", "aria-label": "扩展新版本提醒" },
      h(
        "div",
        { className: "wc-update-banner-head" },
        h("span", { className: "wc-update-badge" }, "发现新版本"),
        h("strong", null, `Wordlight v${state.latestVersion}`),
        h("span", { className: "wc-update-cur" }, `当前 v${state.currentVersion}`)
      ),
      state.notes?.length > 0 &&
        h(
          "ul",
          { className: "wc-update-notes" },
          state.notes.slice(0, 3).map((line, i) => h("li", { key: i }, line))
        ),
      h(
        "div",
        { className: "wc-update-actions" },
        h(
          "a",
          {
            className: "wc-primary",
            href: state.releaseUrl || FALLBACK_RELEASES + "/latest",
            target: "_blank",
            rel: "noreferrer",
          },
          "查看完整更新说明"
        ),
        hasZip &&
          h(
            "a",
            {
              className: "wc-secondary",
              href: state.downloadUrl,
              target: "_blank",
              rel: "noreferrer",
            },
            `下载 ${state.assetName}`
          ),
        onOpenAbout &&
          h(
            "button",
            { type: "button", className: "wc-secondary", onClick: onOpenAbout },
            "升级步骤"
          ),
        h(
          "button",
          {
            type: "button",
            className: "wc-ghost",
            onClick: () => dismiss(state.latestVersion),
          },
          "暂不更新"
        )
      )
    );
  }

  function WlUpdateCard({ update }) {
    const { state, checking, checkNow, dismiss } = update;
    const hasZip = Boolean(state.assetName && state.downloadUrl && state.downloadUrl !== state.releaseUrl);
    return h(
      "section",
      { className: "wc-card wc-update-card", "aria-label": "版本与开源更新" },
      h(
        "div",
        { className: "wc-update-card-top" },
        h(
          "div",
          null,
          h("h2", null, "版本与更新"),
          h(
            "p",
            { className: "wc-update-meta" },
            `当前版本 v${state.currentVersion}`,
            state.latestVersion ? ` · GitHub 最新 v${state.latestVersion}` : "",
            ` · 上次检查：${formatTime(state.checkedAt)}`
          )
        ),
        h(
          "div",
          { className: "wc-update-card-btns" },
          h(
            "button",
            { type: "button", className: "wc-primary", onClick: checkNow, disabled: checking },
            checking ? "正在检查…" : "检查更新"
          ),
          h(
            "a",
            {
              className: "wc-secondary",
              href: FALLBACK_RELEASES,
              target: "_blank",
              rel: "noreferrer",
            },
            "GitHub Releases"
          )
        )
      ),
      state.error && h("p", { className: "wc-update-err", role: "status" }, state.error),
      state.hasUpdate
        ? h(
            "div",
            { className: "wc-update-box is-new" },
            h(
              "div",
              { className: "wc-update-box-title" },
              h("span", { className: "wc-update-badge" }, state.dismissed ? "已暂缓提醒" : "可更新"),
              h("strong", null, state.title || `Wordlight v${state.latestVersion}`)
            ),
            state.notes?.length > 0 &&
              h(
                "ul",
                { className: "wc-update-notes" },
                state.notes.map((line, i) => h("li", { key: i }, line))
              ),
            h(
              "div",
              { className: "wc-update-actions" },
              h(
                "a",
                {
                  className: "wc-primary",
                  href: state.releaseUrl,
                  target: "_blank",
                  rel: "noreferrer",
                },
                "前往 Release 查看并下载"
              ),
              hasZip &&
                h(
                  "a",
                  {
                    className: "wc-secondary",
                    href: state.downloadUrl,
                    target: "_blank",
                    rel: "noreferrer",
                  },
                  `直接下载 ${state.assetName}`
                ),
              !state.dismissed &&
                h(
                  "button",
                  { type: "button", className: "wc-ghost", onClick: () => dismiss(state.latestVersion) },
                  "忽略此版本"
                )
            )
          )
        : h(
            "p",
            { className: "wc-hint" },
            "Wordlight 会每 12 小时轻量核对一次 GitHub Releases，仅在发现新版本时提醒，由你自行决定是否下载升级。升级时解压覆盖原目录并在 chrome://extensions 点击刷新，所有生词本、偏好与 API Key 均会完整保留。"
          )
    );
  }

  return { WlUpdateBanner, WlUpdateCard, useWlUpdateStatus };
})();
