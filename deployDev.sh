#!/usr/bin/env bash
DEPLOY=1
COMPRESS=0
SEND=0
# change DIST-DIRECTORY before you deploy
DIST_DIRECTORY="bml-base"

echo "Starting Deployment"
echo "Building..."
echo ""
# inser base-href between //
ng build --configuration development --base-href /my-base-href/
# terminal-notifier -title 'Done!' -message 'Finished build'

echo "Deploying..."
echo "  > Copying project to server"
# proof if this is your nginx-server
rsync -a dist/$DIST_DIRECTORY root@castor.wla-backend.de:/home/bml-test/
# terminal-notifier -title 'Done!' -message 'Finished deploy of:' $1
