This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Localisation

The application uses `next-intl` with locale-prefixed routes:

- [Français](http://localhost:3000/fr)
- [English](http://localhost:3000/en)
- [العربية](http://localhost:3000/ar)

Translations live in `src/messages/`. The Arabic route automatically uses
right-to-left document direction.

The UI is organized around Material UI in `src/theme/theme.js`, with a
client-side light/dark mode toggle. The root route uses French as the default
locale. Service pages are available in French, English and Arabic:

- `/[locale]/developpement-web`
- `/[locale]/applications-sur-mesure`
- `/[locale]/referencement-seo`
- `/[locale]/creation-site-internet`

Translations live in `src/messages/`. The Arabic route uses right-to-left
document direction.

## Blog

The blog is available at `/[locale]/blog`. Article content and references are
kept in `src/app/[locale]/blog/articles.js`, independently of the UI translation
files. Each article needs a unique slug and content and category labels for
French, English and Arabic; it is then included in the blog and sitemap.

## Contact email

The contact form sends messages through Gmail using Nodemailer. Configure these
server-only environment variables locally and in the deployment provider:

```env
GMAIL_USER=your-gmail-address
GMAIL_APP_PASSWORD=your-16-character-google-app-password
```

Use a Google App Password rather than a regular Gmail password. The form posts
to `src/app/api/contact/route.js`, and these variables must never be exposed
with a `NEXT_PUBLIC_` prefix. Contact requests are delivered to
`yelmouss.devt@gmail.com`.

Google reviews use the Featurable API from the server. Configure:

```env
FEATURABLE_API_KEY=your-server-side-featurable-api-key
FEATURABLE_WIDGET_ID=your-featurable-widget-uuid
GOOGLE_PLACE_ID=your-public-google-place-id # optional map-link fallback
```

Create a widget for the Google Business Profile in the Featurable dashboard,
then copy its UUID from **Embed > API**. The Google Place ID is optional and is
only used as a fallback for the public Google Maps link. Keep
`FEATURABLE_API_KEY` server-only: never add a `NEXT_PUBLIC_` prefix. The reviews
endpoint uses the Featurable Node SDK and does not cache review responses.

## Admin and blog

The admin editor is available at `/fr/admin`. It uses Google OAuth and only accepts
verified Google accounts listed in the comma-separated `AUTHORIZED_ADMINS`
environment variable. For this site, set it to `yelmouss.devt@gmail.com`.

Configure these server-only variables locally and in the deployment provider:
Use `NEXTAUTH_URL=http://localhost:3000` locally and
`NEXTAUTH_URL=https://www.yelmouss.ma` in production.

```env
NEXTAUTH_URL=https://www.yelmouss.ma
AUTH_SECRET=your-random-auth-secret
GOOGLE_CLIENT_ID=your-google-oauth-client-id
GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
AUTHORIZED_ADMINS=yelmouss.devt@gmail.com
MONGODB_URI=your-mongodb-atlas-connection-string
CLOUDINARY_URL=cloudinary://your_api_key:your_api_secret@di5nzb8rp
FREENEWSAPI_API_KEY=your-freenewsapi-key
```

In Google Cloud, add `https://www.yelmouss.ma/api/auth/callback/google` as an
authorized redirect URI; use `http://localhost:3000/api/auth/callback/google`
for local development. `CLOUDINARY_URL` supplies the Cloudinary cloud name,
API key and API secret for signed image uploads. Keep it server-side and out
of `NEXT_PUBLIC_*`. `FREENEWSAPI_API_KEY` powers the blog's technology and
Morocco news sections and must also remain server-side. Those sections show up
to six recent headlines each and refresh their cached data every 30 minutes.
Article details, including available thumbnails, are fetched sequentially for
at most two headlines per feed and cached for six hours. A rate-limited detail
response is cached for the same period to prevent repeated requests; headlines
remain visible while unavailable images are omitted.

Blog articles are stored in MongoDB Atlas and support French, English and Arabic
drafts, headings, paragraphs and multiple Cloudinary Images. The editor at
`/fr/admin` can reorder blocks by dragging them. Articles can be published at
any length; the editor displays a word count without imposing a minimum.
