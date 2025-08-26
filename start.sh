#!/bin/sh
set -e

/app/env.sh

exec nginx -g "daemon off;"
