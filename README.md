# React Unit Testing

A small React + Vite project for practicing unit tests with Vitest and React Testing Library.

It contains an `InvoiceDetails` component that shows an invoice's number, customer, amount, tax rate, total and status, plus tests for it.

## Tech

- React 19 + Vite
- Vitest (jsdom environment)
- React Testing Library + jest-dom

## Project structure

```
src/
  components/InvoiceDetails.jsx      # invoice display component
  utils/invoiceCalculations.js       # calculateTotal(amount, taxRate)
  tests/InvoiceDetails.test.jsx      # component tests
  tests/invoiceCalculations.test.js  # calculation tests
```

## Getting started

```bash
npm install
npm run dev
```

## Running tests

```bash
npx vitest          # watch mode
npx vitest run      # run once
```
