# Earn Craft + Earn Money Website

මෙය XAMPP නැතිව browser එකෙන් විවෘත කළ හැකි static demo website එකකි.

## විවෘත කරන ආකාරය

1. ZIP file එක extract කරන්න.
2. `index.html` file එක double-click කරන්න.
3. Customer website එක browser එකේ විවෘත වේ.
4. Admin panel එකට යාමට `admin.html` open කරන්න.

## Admin Login

- Email: `admin@earncraft.lk`
- Code: `1234`

## Website Structure

### Earn Craft Section

- Earn Craft සඳහා වෙනම user login/register ඇත.
- User video එකෙන් video එක access request කරයි.
- WhatsApp message එක 0762041031 වෙත සකස් වේ.
- Admin panel තුළ Earn Craft වීඩියෝ අංශයෙන් request approve/reject කළ හැක.
- Adminට Earn Craft වීඩියෝ add/delete කළ හැක.

### Earn Money Section

- Earn Money සඳහා වෙනම user login/register ඇත.
- Earn Money login එක Earn Craft login එකට සම්බන්ධ නැත.
- User එක් ගෙවීමකින් lifetime access request කරයි.
- Admin approve කළ පසු userට Earn Money videos සහ micro jobs පෙන්වයි.
- Adminට Earn Money videos add/delete කළ හැක.
- Adminට micro jobs add/delete කළ හැක.

## WhatsApp Number වෙනස් කරන ආකාරය

`assets/js/app.js` file එකේ මෙම line එක සොයන්න:

```js
const WHATSAPP = '94762041031';
```

එහි number එක Sri Lanka international format එකට වෙනස් කරන්න.

උදාහරණය: 0771234567 නම් `94771234567` ලෙස දමන්න.

## GitHub Pages publish කිරීම

1. මෙම files GitHub repository එකකට upload කරන්න.
2. Repository Settings වෙත යන්න.
3. Pages section එක open කරන්න.
4. Branch ලෙස `main` තෝරන්න.
5. Root folder select කර Save කරන්න.
6. ලබා දෙන GitHub Pages link එකෙන් website එක බලන්න.

## වැදගත් සටහන

මෙය static demo website එකක් පමණි. Demo data browser `localStorage` තුළ save වේ.

සැබෑ paid video system එකක් සඳහා පහත දේවල් අවශ්‍ය වේ:

- Secure backend
- Database
- Real authentication
- Protected video hosting
- Payment verification workflow
- Admin roles and security

මෙම version එක client presentation, UI demo, GitHub Pages preview සහ project prototype සඳහා සුදුසුය.
