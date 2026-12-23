# Microblogging Platform

A solo full-stack project covering posts, comments, likes and profiles, with a container deployment architecture for AWS EC2.

[Portfolio](https://bakwowi.dev/#microblogging) · [Source](https://github.com/B6800/Blogging)

## Problem

Build a web application and make its frontend, API and database deliverable through a documented cloud setup.

## My contribution

I designed the REST application across a React frontend, Spring Boot business logic and MariaDB persistence. I configured Docker, Nginx reverse proxy routing and HTTPS for EC2, and set up GitHub Actions for Maven verification, frontend builds and Docker image publication.

## Architecture

![Deployment architecture](architecture.png)

- Nginx serves the React frontend and forwards `/api` requests to Spring Boot.
- Spring Boot uses Java 21 and connects to MariaDB.
- Docker containers provide the documented deployment layout on an Ubuntu EC2 instance.
- HTTPS is documented using Let's Encrypt.

These describe the implementation; personal reasons for selecting these technologies are not documented here.

## Build and image publication

The [current workflow](.github/workflows/ci.yml) runs on pushes to `main` and defines:

1. Maven `clean verify` for the backend.
2. Backend Docker image build and publication to Docker Hub.
3. React dependency installation and production build.
4. Frontend/Nginx Docker image build and publication to Docker Hub.

**Push → verify backend → build and publish backend image → build frontend → build and publish Nginx image**

The current workflow has no EC2 pull/restart or deployment step. Publishing an image does not establish that it was deployed. EC2 rollout is separate from this workflow.

## Evidence and limits

- [Backend test source](streamvault-backend/src/test) includes five test classes covering authentication, comments, exception handling, posts and users.
- The workflow defines verification; passing runs and coverage have not been independently established in this review.
- Live deployment is paused. No uptime, user count or performance result is asserted.

## Deployment review

The documented topology places frontend/Nginx, backend and MariaDB on a Docker network. Nginx exposes the public entry point and forwards API traffic internally. Deployment requires environment-specific image names, database configuration, EC2 access, domain routing and TLS configuration; there is no verified one-command deployment procedure in this README.

## Stack

React · Java 21 · Spring Boot · MariaDB · Docker · Docker Hub · GitHub Actions · AWS EC2 · Ubuntu · Nginx · Let's Encrypt
