#!/bin/sh
curl -s -o /dev/null localhost:8811/index.html || (cd /home/claude/v2/www && setsid nohup python3 -m http.server 8811 >/dev/null 2>&1 & sleep 1)
