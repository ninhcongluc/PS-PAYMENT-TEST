# 💳 Payment System – NestJS

A simple **Invoice & Payment Processing System** built with **NestJS + TypeScript**.

This project simulates real-world payment logic including:

- Partial payments
- Full payments
- Overpayments
- Automatic invoice status transitions
- GST calculation
- In-memory storage

Designed to demonstrate clean architecture, business rule separation, and test-driven development.

---

## 🚀 Features

### 📄 Invoice Management
- Create invoice with multiple items
- Automatic:
  - Subtotal calculation
  - GST calculation
  - Total amount calculation
- Strong validation for numeric values
- Automatic rounding to 2 decimal places

### 💰 Payment Processing
- Support multiple payments per invoice
- Handle:
  - `PENDING`
  - `PARTIAL`
  - `PAID`
  - `OVERPAID`
- Real-time outstanding amount tracking
- Safe floating-point rounding

### 🧪 Testing
- Unit tests with Jest
- Business logic tested independently from controller layer
- Edge case testing (partial + overpayment scenarios)

---

## 🏗 Architecture

### Project Structure

```
src/
├── common/
│   ├── enums/               # Shared enums (InvoiceStatus, etc.)
│   ├── constants/
│   │   ├── error-code.ts    # Centralized error codes
│   │   └── error-message.constant.ts
│   ├── exceptions/
│   │   └── http-bad-request.exception.ts
│   └── utils/               # Pure business utilities (round, getStatus)
│
├── modules/
│   ├── invoice/
│   ├── payment/
│   └── receipt/
```

---

## 🧠 Core Business Logic

### Invoice Calculation

```
subtotal = Σ (quantity × unitPrice)
tax = subtotal × gstRate
totalAmount = subtotal + tax
```

All monetary values are rounded to 2 decimal places.

---

### Payment Status Logic

```
getStatus(totalAmount, totalPaid)
```

Rules:

| Condition | Status |
|-----------|--------|
| totalPaid <= 0 | PENDING |
| totalPaid < totalAmount | PARTIAL |
| totalPaid === totalAmount | PAID |
| totalPaid > totalAmount | OVERPAID |

---

## 🔄 Payment Flow Example

### Scenario: Partial + Overpayment

1. Invoice total: `1000`
2. Payment 1: `300` → `PARTIAL`
3. Payment 2: `750` → `OVERPAID`
4. Outstanding amount becomes `-50`

---

## 🛡 Error Handling Architecture

This project implements a centralized and reusable error strategy.

### 1️⃣ Error Code Management

`error-code.ts`

```ts
export enum ErrorCode {
  INVALID_PAYMENT_AMOUNT = 'INVALID_PAYMENT_AMOUNT',
  INVOICE_NOT_FOUND = 'INVOICE_NOT_FOUND',
}
```

---

### 2️⃣ Error Message Management

`error-message.constant.ts`

```ts
export const ERROR_MESSAGE = {
  INVALID_PAYMENT_AMOUNT: 'Payment amount must be greater than zero',
  INVOICE_NOT_FOUND: 'Invoice not found',
};
```

---

### 3️⃣ Custom Http Exception

`http-bad-request.exception.ts`

Custom wrapper to standardize API error response:

```ts
throw new HttpBadRequestException(
  ErrorCode.INVALID_PAYMENT_AMOUNT,
);
```

### Standard API Response Format

```json
{
  "errorCode": "INVALID_PAYMENT_AMOUNT",
  "message": "Payment amount must be greater than zero"
}
```

---

### ✅ Benefits

- Centralized error definitions
- Consistent API response format
- Clean controller logic
- Reusable across all modules
- Easy to extend for new error cases

---

## 🧪 Testing

Run all unit tests:

```
npm run test
```

Test coverage includes:

- Multiple payments
- Partial payments
- Exact full payment
- Overpayment
- Floating precision handling

---

## ▶️ Installation

```
npm install
```

---

## 🛠 Run Application

```
npm run start:dev
npm run start:prod
```

---

## 📌 Design Principles

- Separation of concerns (Controller / Service / Utils)
- Pure business logic isolated in utilities
- Strong typing with enums


---

## 👨‍💻 Author

Luke