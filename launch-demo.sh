#!/bin/bash

# Script to launch DogBro Market Data demo in separate iTerm windows

PROJECT_DIR="/Users/julian/dogbro-index-client"

# Function to create new iTerm window and run command
launch_in_iterm() {
    local title=$1
    local command=$2

    osascript <<EOF
tell application "iTerm"
    activate

    -- Create new window
    set newWindow to (create window with default profile)

    -- Get the current session
    tell current session of newWindow
        -- Set window title
        set name to "$title"

        -- Change to project directory
        write text "cd \"$PROJECT_DIR\""
        delay 0.5

        -- Run command
        write text "$command"
    end tell
end tell
EOF
}

echo "Launching DogBro Market Data Demo..."
echo "=================================="

# Launch Mock Server in first window
echo "Starting Mock Server on port 3001..."
launch_in_iterm "Mock Data Server (Port 3001)" "node mock-server.js"

# Wait a bit for server to start
sleep 2

# Launch React App in second window
echo "Starting React App on port 3000..."
launch_in_iterm "React App (Port 3000)" "npm start"

echo ""
echo "✅ Demo launched successfully!"
echo ""
echo "Two iTerm windows have been opened:"
echo "  1. Mock Data Server - running on http://localhost:3001"
echo "  2. React Frontend - running on http://localhost:3000"
echo ""
echo "The browser should open automatically to http://localhost:3000"
echo "You should see live market data with values ranging from 0 to 99999"
echo ""
echo "To stop the demo, close the iTerm windows or press Ctrl+C in each terminal."
