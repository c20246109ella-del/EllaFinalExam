# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Contact form (Resend)

The Plan Your Visit form posts messages to the server-side `/api/contact` endpoint. The rest of the site remains statically generated; Astro's Vercel adapter deploys this endpoint as an on-demand function.

Local setup:

1. Copy `.env.example` to `.env`.
2. Set `RESEND_API_KEY` to a Resend API key.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive inquiries.
4. Optionally set `RESEND_FROM_EMAIL` to a sender name and address on a domain verified in Resend.
5. Restart `npm run dev` after changing `.env`.

Vercel setup:

1. Open the Vercel project and go to **Settings → Environment Variables**.
2. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` for Production, Preview, and Development.
3. Optionally add `RESEND_FROM_EMAIL`.
4. Redeploy after adding or changing variables.

The default sender uses Resend's `onboarding@resend.dev` address and is suitable only for testing with the account's allowed recipient. For public delivery, verify a domain in Resend and set `RESEND_FROM_EMAIL`, for example `Bohol Guide <contact@yourdomain.com>`. Never expose the API key in browser code or commit `.env` to the repository. The form includes server-side validation and a honeypot field; failed submissions redirect to `/error` with a specific reason.
