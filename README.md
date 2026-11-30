# Astro Starter Kit: Basics

```sh
pnpm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm build`           | Build your production site to `./dist/`          |
| `pnpm preview`         | Preview your build locally, before deploying     |
| `pnpm astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Contact form delivery

Copy `.env.example` to `.env` for local development and set `RESEND_API_KEY` to a Resend key with sending access. Verify the domain used by `RESEND_FROM_EMAIL` in Resend. The default sender is `form@importa.pro`. The English form delivers to `hello@importa.pro` and the Spanish form delivers to `hola@importa.pro`. Replies go to the address entered in the form. Zoho can continue receiving mail at the existing addresses.

Set the same environment variables in Vercel for the server-side form action. From this directory, deploy to the project that serves importa.pro with `vercel deploy --prod --scope renzofbns --project importa-landing-page-1dsa`. Astro selects the Vercel adapter during the build.

For a standalone Node.js host, set the same variables and run `pnpm build` followed by `pnpm start`.
