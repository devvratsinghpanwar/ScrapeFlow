# Use the official Ubuntu base image
FROM ubuntu:latest

# Set environment variable to avoid interactive prompts during package installation
ENV DEBIAN_FRONTEND=noninteractive

# Update package list and install dependencies
RUN apt-get update && apt-get install -y \
    wget \
    curl \
    sudo \
    libx11-dev \
    libxkbfile-dev \
    libsecret-1-dev \
    libgdk-pixbuf-2.0-0 \
    libgtk-3-0 \
    libxss1 \
    libasound2t64 \
    x11-apps \
    && rm -rf /var/lib/apt/lists/*

# Set the default working directory
WORKDIR /home/vscode

# Install Visual Studio Code
RUN wget -q https://go.microsoft.com/fwlink/?LinkID=760868 -O vscode.deb && \
    sudo dpkg -i vscode.deb && \
    sudo apt-get install -f

# Expose the necessary port
EXPOSE 8080

# Set the default command to run VS Code
CMD ["code", "--no-sandbox", "--user-data-dir=/home/vscode/.vscode-root"]
