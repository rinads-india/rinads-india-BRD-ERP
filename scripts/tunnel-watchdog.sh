#!/usr/bin/env bash
# Keeps a localhost.run SSH tunnel alive for the local preview proxy (port 8080),
# restarting it automatically whenever it drops, and recording the current
# live URL to /tmp/tunnel-current-url.txt.
set -u

LOG_FILE="/tmp/tunnel-watchdog.log"
URL_FILE="/tmp/tunnel-current-url.txt"

echo "[watchdog] starting at $(date -u +%FT%TZ)" >> "$LOG_FILE"

while true; do
  RUN_LOG="/tmp/tunnel-run-$(date +%s).log"
  ssh -o StrictHostKeyChecking=no \
      -o ServerAliveInterval=15 \
      -o ServerAliveCountMax=3 \
      -o ExitOnForwardFailure=yes \
      -R 80:127.0.0.1:8080 nokey@localhost.run > "$RUN_LOG" 2>&1 &
  SSH_PID=$!

  URL=""
  for _ in $(seq 1 20); do
    URL=$(grep -o 'https://[a-z0-9]*\.lhr\.life' "$RUN_LOG" | head -1)
    if [ -n "$URL" ]; then
      break
    fi
    sleep 1
  done

  if [ -n "$URL" ]; then
    echo "$URL" > "$URL_FILE"
    echo "[watchdog] $(date -u +%FT%TZ) tunnel up: $URL (pid $SSH_PID)" >> "$LOG_FILE"
  else
    echo "[watchdog] $(date -u +%FT%TZ) failed to establish tunnel, retrying" >> "$LOG_FILE"
  fi

  wait "$SSH_PID"
  echo "[watchdog] $(date -u +%FT%TZ) tunnel process exited, restarting in 2s" >> "$LOG_FILE"
  rm -f "$RUN_LOG"
  sleep 2
done
