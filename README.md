<div align="center">
  <img src="https://raw.githubusercontent.com/cartova-app/cartova/main/logo2.png" alt="Cartova Logo" width="300"/>

  <h1>Cartova Storefront</h1>
  <p><strong>The beautiful, high-performance customer storefront</strong></p>

  <p>
    <a href="https://cartova.dev">Website</a> •
    <a href="https://github.com/cartova-app/cartova/issues">Issues</a> •
    <a href="https://github.com/cartova-app/cartova/discussions">Community</a>
  </p>

  <p>
    <a href="https://github.com/cartova-app/storefront/stargazers">
      <img src="https://img.shields.io/github/stars/cartova-app/storefront?style=for-the-badge&color=FFB000" alt="Stars" />
    </a>
    <a href="https://github.com/cartova-app/storefront/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-ELv2-FFB000?style=for-the-badge" alt="License" />
    </a>
  </p>
</div>

---

> [!WARNING]
> 🚧 **Work in Progress:** Cartova is currently under heavy development. The APIs, architecture, and features are subject to change. It is **NOT** ready for production use yet. Please stay tuned for our first stable release!

## About
This repository provides the high-performance, customer-facing storefront for Cartova, enabling end-users to browse products, manage their carts, and checkout seamlessly.

## Software Architecture

### Core Technologies
- **Next.js (App Router):** Leveraging React Server Components (RSC) for maximum performance and SEO indexing.
- **TypeScript:** Enforcing type integrity across server and client boundaries.

### Directory Structure
The architecture leverages Next.js paradigms with a strict separation between routing/fetching and presentation:
- `src/app/`: File-system based router. Responsible for Server-Side Rendering (SSR), Static Site Generation (SSG), and data fetching logic.
- `src/components/`: Reusable, stateless UI components (e.g., product grids, navigation bars). These components are purely presentational and receive data via props from the `app` layer.

### Rendering Strategy
By defaulting to Server Components in `src/app/`, the storefront minimizes client-side JavaScript payloads. Client Components are only introduced at the leaf nodes (inside `src/components/`) where interactivity is required.

## Getting Started

### Prerequisites
- Node.js
- `pnpm`

### Installation & Execution
```bash
# 1. Clone the repository
git clone https://github.com/cartova-app/storefront.git
cd storefront

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

## License

Cartova is licensed under the **Elastic License 2.0 (ELv2)**. 

In short, you can run, modify, and host the software for your own ecommerce stores or clients. However, you **may not** offer the software to third parties as a managed service (SaaS), nor may you use it to offer a competing ecommerce builder, website builder, or software development platform. For the full legal terms, please read the [LICENSE](./LICENSE).
