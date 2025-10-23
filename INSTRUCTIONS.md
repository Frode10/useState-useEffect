# Hvordan kjøre prosjektet

## Installasjon

Dependencies er allerede installert, men hvis du trenger å installere dem igjen:

```bash
npm install
```

## Kjøre utviklingsserver

For å starte utviklingsserveren:

```bash
npm run dev
```

Prosjektet vil kjøre på `http://localhost:5173` (eller en annen port hvis 5173 er opptatt).

## Bygge for produksjon

For å bygge prosjektet for produksjon:

```bash
npm run build
```

## Viktig: Cookie-bilde

Merk at du må legge til et `cookie.png` bilde i `public/` mappen for at CookieClicker-komponenten skal vise bildet korrekt.

Alternativt kan du endre CookieClicker.jsx til å bruke et emoji 🍪 i stedet for bilde.

## Komponenter

Prosjektet består av tre komponenter:

1. **CookieClicker** - Klikk på kjeksen for å få poeng
2. **CatFacts** - Viser tilfeldige kattfakta fra API
3. **Users** - Vis og legg til brukere

Alle komponentene bruker React Hooks (`useState` og `useEffect`).
