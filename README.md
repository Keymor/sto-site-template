# Car service landing page with online booking

A one-page website template for a car service station (СТО). Customers see services and prices, and they can book a visit from their phone in about 30 seconds. Each booking goes straight to the owner in Telegram.

**Live demo:** https://sto-site-template.vercel.app

![Desktop](docs/screenshot-desktop.png)

<p>
  <img src="docs/screenshot-mobile.png" width="260" alt="Mobile">
  <img src="docs/screenshot-full.png" width="520" alt="Full page">
</p>

## Features

- **Online booking.** Pick a service, a day and a free time slot. Busy and past slots are disabled. Validation and success states are included.
- **Telegram notifications.** A Vercel serverless function (`api/booking.js`) sends each booking to the owner's Telegram chat. Without a bot token the form runs in demo mode.
- **Mobile first.** Large tap targets, a sticky header and a layout checked at 360 px.
- **GSAP animations.** A hero zoom with parallax, staggered reveals on scroll, counting rating numbers, and an animated phone mock-up that "books" a slot and receives a notification. Animations turn off when the user's system asks for reduced motion.
- **One config per client.** Name, texts, prices, schedule, time slots and contacts live in `src/data/business.js`. A new client means editing one file and swapping the photo.

## Tech stack

React 19 · Vite 6 · GSAP 3 (`@gsap/react`, ScrollTrigger) · Vercel Functions · plain CSS with light and dark themes

## Project structure

```
api/booking.js             Serverless function: validates the booking, sends it to Telegram
src/data/business.js       Everything specific to one client
src/animations.js          All GSAP timelines in one place
src/components/            Header, Hero, Services, Steps, MobileBooking, BookingForm, Contacts
public/hero.jpg            Hero photo
```

## Run locally

```bash
npm install
npm run dev
```

The form works in demo mode locally, because `/api/booking` only exists on Vercel. Run `npx vercel dev` to test the function too.

## Deploy and connect Telegram

1. Import the repository into Vercel. It detects Vite automatically.
2. Create a bot with [@BotFather](https://t.me/BotFather) and copy its token.
3. Send any message to the bot from the owner's account, then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id`.
4. In Vercel → Settings → Environment Variables, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`, then redeploy.

## Customize for a new client

1. Edit `src/data/business.js`: name, title, rating, phone, address, schedule, services and prices.
2. Replace `public/hero.jpg` with a photo of their workshop.
3. Change the brand colors in the `:root` variables at the top of `src/styles.css`.

## Credits

Hero photo from [Pexels](https://www.pexels.com/photo/6870324/) (free to use under the Pexels license). The business in the demo is fictional.

## License

MIT
