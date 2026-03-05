# # You can use most Debian-based base images
# FROM node:21-slim

# # Install curl
# RUN apt-get update && apt-get install -y curl && apt-get clean && rm -rf /var/lib/apt/lists/*

# COPY compile_page.sh /compile_page.sh
# RUN chmod +x /compile_page.sh

# # Install dependencies and customize sandbox
# WORKDIR /home/user/nextjs-app

# RUN npx --yes create-next-app@15.3.3 . --yes

# RUN npx --yes shadcn@2.6.3 init --yes -b neutral --force
# RUN npx --yes shadcn@2.6.3 add --all --yes

# # Move the Nextjs app to the home directory and remove the nextjs-app directory
# RUN mv /home/user/nextjs-app/* /home/user/ && rm -rf /home/user/nextjs-app



# Use stable LTS Node version
FROM node:20-slim

# Install curl
RUN apt-get update && apt-get install -y curl && apt-get clean && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /home/user

# Create Next.js app (latest 15)
RUN npx --yes create-next-app@latest . \
  --ts \
  --eslint \
  --tailwind \
  --app \
  --turbopack \
  --import-alias "@/*" \
  --yes

# Install shadcn/ui properly
RUN npx --yes shadcn@latest init --yes
RUN npx --yes shadcn@latest add --all --yes

# Explicitly install animation plugin (IMPORTANT FIX)
RUN npm install tailwindcss-animate

# Ensure Tailwind config includes plugin
RUN sed -i "s/plugins: \\[/plugins: [require('tailwindcss-animate'), /" tailwind.config.ts || true

# Copy compile script
COPY compile_page.sh /compile_page.sh
RUN sed -i 's/\r$//' /compile_page.sh && chmod +x /compile_page.sh