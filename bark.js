// @description Adds a chatbar button to bark in chat
// @version 0.1.0
// @author enzomtp
// @permissions discord
"use strict";
(() => {
  // plugins/bark/src/index.ts
  var BARKS = [
    "bark",
    "woof",
    "arf",
    "ruff",
    "awrf",
    "awruff",
    "grr",
    "boof",
    "wuff",
    "wruff-wruff",
    "woof woof",
    "arf arf",
    "bwoof",
    "bark bark",
    "awrf awrf",
    "woof-woof",
    "ruff ruff",
    "ouaf",
    "awrfawrf",
    "wooof"
  ];
  var BARK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path fill="#000" d="m309.6 158.5l23.1-138.7C334.6 8.4 344.5 0 356.1 0c7.5 0 14.5 3.5 19 9.5L392 32h52.1c12.7 0 24.9 5.1 33.9 14.1L496 64h56c13.3 0 24 10.7 24 24v24c0 44.2-35.8 80-80 80h-69.3l-5.1 30.5zM416 256.1V480c0 17.7-14.3 32-32 32h-32c-17.7 0-32-14.3-32-32V364.8c-24 12.3-51.2 19.2-80 19.2s-56-6.9-80-19.2V480c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V249.8c-28.8-10.9-51.4-35.3-59.2-66.5L1 167.8c-4.3-17.1 6.1-34.5 23.3-38.8s34.5 6.1 38.8 23.3l3.9 15.5C70.5 182 83.3 192 98 192h205.8zM464 80a16 16 0 1 0-32 0a16 16 0 1 0 32 0"/></svg>';
  var isDesktop = phoenix.platform === "windows" || phoenix.platform === "linux" || phoenix.platform === "macos";
  var ICON = isDesktop ? BARK_SVG : "res://ic_mana_emoji_smiling_face_with_smiling_eyes";
  async function resolveChannelId(ctx) {
    if (ctx.channelId) return ctx.channelId;
    try {
      const selected = await phoenix.discord.command("last_selected");
      return typeof selected?.channel_id === "string" && selected.channel_id.length > 0 ? selected.channel_id : null;
    } catch (err) {
      phoenix.log.warn("Failed to read selected channel:", err);
      return null;
    }
  }
  async function sendBark(ctx) {
    const channelId = await resolveChannelId(ctx);
    if (!channelId) {
      phoenix.ui.toast("No open channel to bark in");
      return;
    }
    const content = BARKS[Math.floor(Math.random() * BARKS.length)];
    try {
      const res = await phoenix.discord.post(`/channels/${channelId}/messages`, { content });
      if (!res.ok) {
        phoenix.log.warn("Failed to send bark:", res.status);
        phoenix.ui.toast(`Couldn't bark (HTTP ${res.status})`);
      }
    } catch (err) {
      phoenix.log.error("Failed to send bark:", err);
      phoenix.ui.toast("Couldn't bark right now");
    }
  }
  var removeButton;
  function syncButton(show) {
    if (show && !removeButton) {
      removeButton = phoenix.ui.addComposerButton({
        label: "Bark",
        icon: ICON,
        onPress(ctx) {
          void sendBark(ctx);
        }
      });
    } else if (!show && removeButton) {
      removeButton();
      removeButton = void 0;
    }
  }
  var settings = phoenix.settings.define({
    showIcon: {
      type: "switch",
      title: "Show bark button",
      description: "Show bark button in the chat bar",
      default: true,
      onChange(show) {
        syncButton(show);
      }
    }
  });
  syncButton(settings.showIcon);
  phoenix.onUnload(() => {
    syncButton(false);
  });
})();
