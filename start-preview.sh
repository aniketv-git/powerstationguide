#!/bin/bash
cd "$(dirname "$0")"
echo "Starting preview server..."
npx serve -l 4321 -s dist &
sleep 2
echo "Server running at http://localhost:4321"
echo "Opening in browser..."
open http://localhost:4321
