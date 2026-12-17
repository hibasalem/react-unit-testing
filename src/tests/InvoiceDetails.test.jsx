import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { InvoiceDetails } from "../components/InvoiceDetails";

const defaultProps = {
  invoiceNumber: "INV-001",
  customerName: "Jane Doe",
  amount: 100,
  dueDate: "2026-12-31",
  taxRate: 0.1,
  status: "paid",
};

const renderInvoice = (props = {}) =>
  render(<InvoiceDetails {...defaultProps} {...props} />);

describe("InvoiceDetails", () => {
  it("renders the invoice number as a heading", () => {
    renderInvoice();
    expect(
      screen.getByRole("heading", { name: "#Invoice: INV-001" })
    ).toBeInTheDocument();
  });

  it("renders the customer name", () => {
    renderInvoice();
    expect(screen.getByText("Customer: Jane Doe")).toBeInTheDocument();
  });

  it("formats the amount with two decimals", () => {
    renderInvoice({ amount: 99.5 });
    expect(screen.getByText("Amount: $99.50")).toBeInTheDocument();
  });

  it("renders the tax rate as a percentage", () => {
    renderInvoice({ taxRate: 0.2 });
    expect(screen.getByText("Tax Rate: 20%")).toBeInTheDocument();
  });

  it("calculates the total including tax", () => {
    renderInvoice({ amount: 100, taxRate: 0.1 });
    expect(screen.getByText("Total: $110.00")).toBeInTheDocument();
  });

  it("rounds the total to two decimals", () => {
    renderInvoice({ amount: 19.99, taxRate: 0.2 });
    expect(screen.getByText("Total: $23.99")).toBeInTheDocument();
  });

  it("shows total equal to amount when tax rate is zero", () => {
    renderInvoice({ amount: 50, taxRate: 0 });
    expect(screen.getByText("Tax Rate: 0%")).toBeInTheDocument();
    expect(screen.getByText("Total: $50.00")).toBeInTheDocument();
  });

  it("renders the due date", () => {
    renderInvoice();
    expect(screen.getByText("Due Date: 2026-12-31")).toBeInTheDocument();
  });

  it("applies the 'paid' class when status is paid", () => {
    renderInvoice({ status: "paid" });
    const badge = screen.getByText("paid");
    expect(badge).toHaveClass("status", "paid");
    expect(badge).not.toHaveClass("overdue");
  });

  it("applies the 'overdue' class when status is overdue", () => {
    renderInvoice({ status: "overdue" });
    const badge = screen.getByText("overdue");
    expect(badge).toHaveClass("status", "overdue");
    expect(badge).not.toHaveClass("paid");
  });

  it.each(["paid", "pending", "overdue"])(
    "renders status '%s' with matching class names",
    (status) => {
      renderInvoice({ status });
      const badge = screen.getByText(status);
      expect(badge.tagName).toBe("SPAN");
      expect(badge).toHaveClass("status", status);
    }
  );
});
