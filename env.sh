#!/bin/bash

## This script reads .env file and uses keys and values to generate a env.js file.
## The env.js file is included in index.html to provide window.env variables, also see Env.tsx
## It is executed every time a docker container is started and replaces default values from
## .env with shell environment variables provided in the docker context.

env_file=/app/env.js
env_file_src=/app/.env

rm -f "$env_file"
echo "window.env = {" > "$env_file"

while read -r line || [[ -n "$line" ]]; do
  # Skip comments and blank lines
  [[ "$line" =~ ^[[:space:]]*# ]] && continue
  [[ "$line" =~ ^[[:space:]]*$ ]] && continue

  varname=$(printf '%s\n' "$line" | sed -e 's/=.*//')
  varvalue=$(printf '%s\n' "$line" | sed -e 's/^[^=]*=//' | sed 's/\r//')

  value="${!varname}"
  [[ -z $value ]] && value=$varvalue
  value_escaped=$(printf '%s' "$value" | sed 's/\\/\\\\/g' | sed 's/"/\\"/g')

  echo "  \"$varname\": \"$value_escaped\"," >> "$env_file"
done < "$env_file_src"

# Add a harmless dummy entry as the last one with no trailing comma
echo "  \"DUMMy\": \"\"" >> "$env_file"
echo "};" >> "$env_file"
