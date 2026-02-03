#!/bin/sh

# Wait for database to be ready
echo "Waiting for database to be ready..."
while ! nc -z postgres 5432; do
  sleep 1
done
echo "Database is ready!"

# Change to app directory
cd /app

# Generate Prisma client
echo "Running prisma generate..."
npm run db:generate

# Push database schema
echo "Running prisma db push..."
npm run db:push

# Seed database
echo "Running prisma db seed..."
npm run db:seed

# Start the application
echo "Starting the application..."
exec "$@"