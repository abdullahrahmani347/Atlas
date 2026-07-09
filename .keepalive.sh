#!/bin/bash
cd /home/z/my-project
while true; do
  echo "[$(date)] Starting Next.js..."
  npx next dev -p 3000 --webpack 2>&1 | tee dev.log &
  PID=$!
  sleep 15
  # Warm up
  curl -s -o /dev/null http://localhost:3000/ 2>/dev/null
  # Wait for process to die
  wait $PID 2>/dev/null
  echo "[$(date)] Next.js died. Restarting in 3s..."
  sleep 3
done
