import "./App.css";
import { InvoiceDetails } from "./components/InvoiceDetails";

function App() {
  return (
    <>
      <InvoiceDetails
        invoiceNumber={100}
        customerName={"Hiba"}
        amount={500}
        dueDate={"17 dev 2026"}
        taxRate={0.1}
        status={"paid"}
      ></InvoiceDetails>
    </>
  );
}

export default App;
