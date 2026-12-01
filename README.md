# Bíóhöllin – User Flow og Wireframing

Skipulag á vefsíðu kvikmyndahúss áður en forritun hefst: markmið notandans, User Flow, Mobile First wireframes og skipting í React Components.

👉 **Wireframes eru útfærð sem React components** (Vite + React Router) í [src/](src/). Hægt er að smella í gegnum allt flæðið og kveikja/slökkva á merkingum sem sýna hvaða component er hvar.

```bash
npm install
npm run dev
```

```
src/
├── App.jsx            # Header, routes og Footer
├── data.js            # Gervigögn: myndir, sýningar, salur
├── pages/             # Einn skjár fyrir hvert skref í flæðinu
│   ├── HomePage.jsx           /
│   ├── MoviePage.jsx          /mynd/:id
│   ├── SeatSelectionPage.jsx  /kaupa/:showId/saeti
│   ├── CheckoutPage.jsx       /kaupa/:showId/greidsla
│   └── ConfirmationPage.jsx   /kaupa/stadfesting
└── components/        # 18 components – sjá töflu í kafla 5
```

## 1. Vefsíða

**Kvikmyndahús** – vefsíða þar sem notendur sjá hvaða myndir eru í sýningu og kaupa miða í sæti að eigin vali.

## 2. Aðalmarkmið notandans

> Notandi heimsækir vefsíðu kvikmyndahússins til að finna mynd sem er í sýningu og kaupa miða á ákveðna sýningu – markmiðinu er náð þegar hann fær staðfestingu og rafrænan miða.

## 3. User Flow

```mermaid
flowchart LR
    A[Forsíða] --> B[Velja mynd og sýningartíma]
    B --> C[Velja sæti]
    C --> D[Greiðsla]
    D --> E[Staðfesting og rafrænn miði]
    A -. flýtileið: sýningartími á MovieCard .-> C
```

```
┌─────────┐   ┌──────────────────┐   ┌────────────┐   ┌──────────┐   ┌─────────────┐
│ Forsíða │ → │ Velja mynd &     │ → │ Velja sæti │ → │ Greiðsla │ → │ Staðfesting │
│         │   │ sýningartíma     │   │            │   │          │   │ & miði      │
└─────────┘   └──────────────────┘   └────────────┘   └──────────┘   └─────────────┘
```

**Hvernig ferðalagið er gert einfalt:**
- Sýningartímar birtast beint á kvikmyndaspjöldum á forsíðu – sá sem veit hvað hann vill sjá fer beint í sætaval.
- Ekki þarf að stofna aðgang; nafn og netfang duga.
- `BookingSteps` sýnir alltaf hvar notandinn er staddur í kaupferlinu.
- Aðalhnappurinn („Halda áfram" / „Greiða") er alltaf neðst á skjánum, innan seilingar þumalsins.

## 4. Wireframes – Mobile First

Fimm skjáir, einn fyrir hvert skref í flæðinu, hannaðir fyrir ~360px breidd:

| Skref | Skjár | Helsta efni (í forgangsröð) |
|---|---|---|
| 1 | Forsíða | Header/valmynd → Hero með „Kaupa miða" → dagsetningarval → listi af myndum með sýningartímum → Footer |
| 2 | Kvikmynd | Stikla → titill og upplýsingar → lýsing → dagsetningarval → sýningartímar |
| 3 | Sætaval | Framvinda → yfirlit sýningar → fjöldi miða → sætakort → „Halda áfram" |
| 4 | Greiðsla | Framvinda → yfirlit pöntunar og verð → form (nafn, netfang, kort) → „Greiða" |
| 5 | Staðfesting | ✓ skilaboð → miði með QR kóða → „Vista miða" / „Til baka á forsíðu" |

Á stærri skjám raðast `MovieCard` í grid með 2–4 dálkum og `OrderSummary` færist í hliðardálk.

## 5. React Components

| Component | Skjáir | Endurnýtanlegur | Props |
|---|---|---|---|
| `Header` | 1–5 | ✅ allar síður | `variant` („default" / „checkout") |
| `Navigation` | 1, 2, 5 | ✅ | `links`, `isOpen`, `onClose` |
| `HeroSection` | 1 | ✅ | `title`, `image`, `ctaText`, `ctaLink` |
| `DateSelector` | 1, 2 | ✅ | `dates`, `selectedDate`, `onSelect` |
| `MovieCard` | 1 | ✅ | `movie`, `showtimes` |
| `ShowtimeButton` | 1, 2 | ✅ | `time`, `hall`, `format`, `size`, `onClick` |
| `ShowtimeList` | 2 | að hluta | `showtimes`, `date` |
| `MovieDetails` | 2 | – | `movie` |
| `BookingSteps` | 3, 4, 5 | ✅ | `steps`, `currentStep` |
| `OrderSummary` | 3, 4 | ✅ | `movie`, `showtime`, `seats`, `total`, `compact` |
| `TicketCounter` | 3 | ✅ | `value`, `min`, `max`, `onChange` |
| `SeatMap` | 3 | ✅ mismunandi salir | `layout`, `takenSeats`, `selectedSeats`, `onToggleSeat` |
| `Seat` | 3 | ✅ mörgum sinnum | `id`, `status` („free" / „taken" / „selected"), `onClick` |
| `CheckoutForm` | 4 | – | `onSubmit`, `total` |
| `FormInput` | 4 | ✅ öll form | `label`, `type`, `placeholder`, `value`, `error` |
| `TicketCard` | 5 | ✅ líka á „Mínir miðar" | `ticket` |
| `Button` | 1, 3, 4, 5 | ✅ alls staðar | `label`, `variant`, `disabled`, `onClick` |
| `Footer` | 1, 2, 5 | ✅ allar síður | – |

**Mest endurnýttir:** `Header`, `Footer`, `Button`, `BookingSteps`, `OrderSummary` og `ShowtimeButton` – sami component birtist á mörgum síðum en fær mismunandi gögn í gegnum props (t.d. `BookingSteps currentStep={2}`, `Button variant="secondary"`).

### Component tré

```
App
├── Header ─ Navigation
├── HomePage            → HeroSection(Button), DateSelector, MovieCard[] (ShowtimeButton[])
├── MoviePage           → MovieDetails, DateSelector, ShowtimeList (ShowtimeButton[])
├── SeatSelectionPage   → BookingSteps, OrderSummary, TicketCounter, SeatMap (Seat[]), Button
├── CheckoutPage        → BookingSteps, OrderSummary, CheckoutForm (FormInput[]), Button
├── ConfirmationPage    → BookingSteps, TicketCard, Button ×2
└── Footer
```
