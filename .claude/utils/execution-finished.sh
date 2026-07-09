#!/usr/bin/env bash
terminal-notifier \
  -title "Claude Code" \
  -subtitle "Execution finished" \
  -message "Claude has completed execution at $(date '+%H:%M:%S')" \
  -sound "Submarine"

