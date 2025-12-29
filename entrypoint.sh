#!/bin/bash
echo "migration started..."

# migrate db schema
npm run prisma:migrate

# genearte prisma client
npm run prisma:generate