# ShopShot
Turns one product photo into four listing-ready sizes on a white background, for small shop owners.

## Cloudinary features
- Signed upload through the Upload API
- Padding without cropping (`c_pad,b_white`)
- Automatic format and quality (`f_auto,q_auto`)
- Forced download (`fl_attachment`)

## Deploy on Vercel
1. Import this repository at vercel.com/new (framework preset: Other).
2. Add the four variables from `.env.example` under Environment Variables.
3. Deploy.

## Run locally
Copy `.env.example` to `.env.local`, fill it in, then run `npx vercel dev`.
