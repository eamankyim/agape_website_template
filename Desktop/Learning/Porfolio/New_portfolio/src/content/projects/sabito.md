---
title: Sabito Marketplace
role: Solo Founder, UX Designer & Fullstack Developer
company: Personal Project
year: 2024
tags:
  - UX Research
  - Product Design
  - Fullstack Development
  - Mobile Development
  - Microservices
  - Marketplace
featured: true
thumbnail: /images/sabito-thumbnail.jpg
summary: A marketplace application where I lead all aspects from UX research and Figma prototypes to backend engineering and deployment across website, web app, and mobile app platforms, demonstrating end-to-end product ownership.
website: https://sabito.app
webApp: https://app.sabito.app
mobileApp: https://apps.apple.com/sabito
impact:
  metric: "Solo project"
  description: "Full lifecycle product development"
heroImage: /images/sabito-hero.jpg
---

## Overview

Sabito is a marketplace application I'm building as a solo project, handling everything from initial UX research and design to backend architecture and deployment. The platform is available across three interfaces: a marketing website, a full-featured web application, and a native mobile app. This project showcases my ability to own a product end-to-end across multiple platforms, making decisions driven by user needs, system performance, and business strategy.

## The Challenge

Building a marketplace requires solving multiple complex problems simultaneously:
- Creating trust between buyers and sellers
- Designing intuitive discovery and search experiences
- Building scalable backend architecture
- Ensuring smooth transaction flows
- Balancing feature richness with simplicity

As a solo developer, I needed to prioritize ruthlessly and make technical decisions that would scale while maintaining development velocity.

## My Role & Process

### UX Research & Strategy

I started with extensive user research:
- Interviewed potential buyers and sellers to understand pain points
- Analyzed existing marketplace platforms to identify opportunities
- Created user personas and journey maps
- Defined core value propositions

### Design Process

**Figma Prototyping**: I created high-fidelity prototypes in Figma, iterating based on:
- User feedback from prototype testing
- Technical feasibility assessments
- Performance considerations
- Development timeline constraints

**Design System**: Built a comprehensive design system that would:
- Ensure consistency across the platform
- Speed up development
- Make future iterations easier
- Support both web and mobile experiences

### Technical Architecture

I architected the backend using microservices principles:
- **Gateway Service**: API routing and rate limiting
- **Auth Service**: Authentication and authorization
- **User Service**: User profiles and preferences
- **Product Service**: Product listings and management
- **Search Service**: Elasticsearch-powered search
- **Notification Service**: Real-time notifications
- **Payment Service**: Transaction processing
- **Analytics Service**: User behavior tracking
- **Reporting Service**: Business intelligence

**Technology Choices**:
- **PostgreSQL**: Primary database for relational data
- **Prisma**: Type-safe database ORM
- **Redis**: Caching and session management
- **RabbitMQ**: Message queue for async processing
- **Docker**: Containerization for deployment

### Multi-Platform Development

**Website**: Built a marketing website to showcase the platform and drive user acquisition.

**Web App**: Developed a full-featured web application with:
- Performance: Optimized bundle sizes and lazy loading
- Accessibility: WCAG 2.1 AA compliance
- Responsive design: Mobile-first approach
- Progressive enhancement: Core functionality works without JavaScript

**Mobile App**: Created native mobile applications (iOS and Android) using Flutter/React Native, ensuring:
- Native performance and feel
- Platform-specific design patterns
- Seamless synchronization with web platform
- Offline capabilities where needed

## Key Features

### Intelligent Search
Designed a search experience that learns from user behavior, with filters that adapt based on context and category.

### Trust & Safety
Created clear trust indicators, verification badges, and review systems that help users feel confident in transactions.

### Seller Dashboard
Built an intuitive dashboard for sellers to manage listings, track performance, and understand their business metrics.

### Buyer Experience
Focused on making discovery enjoyable, with personalized recommendations and smooth checkout flows.

## Design Decisions

### Why Microservices?
I chose microservices because:
- Allows independent scaling of different features
- Enables faster iteration on specific components
- Makes it easier to add new features without affecting existing ones
- Better aligns with how I work as a solo developer (can focus on one service at a time)

### Why This Tech Stack?
- **PostgreSQL + Prisma**: Type safety and excellent developer experience
- **Redis**: Fast caching for search and session management
- **RabbitMQ**: Reliable async processing for notifications and analytics
- **Docker**: Consistent deployment across environments

## Impact & Learnings

### What I've Learned

1. **User Research is Non-Negotiable**: Every design decision must be validated with real users
2. **Technical Debt Compounds**: Making the right architectural decisions early saves time later
3. **Performance is a Feature**: Fast experiences are more important than feature richness
4. **Solo Development Requires Discipline**: Need to balance speed with quality

### Current Status

The project is in active development, with core features implemented and user testing underway. I'm iterating based on real user feedback and performance metrics.

## Technical Stack

**Website**:
- Astro/Next.js for static marketing site
- TypeScript
- Tailwind CSS

**Web App**:
- React/Next.js
- TypeScript
- Tailwind CSS
- Custom design system

**Mobile App**:
- Flutter/React Native
- TypeScript
- Native iOS and Android builds

**Backend**:
- Node.js
- PostgreSQL with Prisma
- Redis
- RabbitMQ
- Docker

**Infrastructure**:
- Container orchestration
- CI/CD pipelines
- Monitoring and logging
- Multi-platform deployment

