import "./App.css";
import { OrderEntry } from "./components/orderEntry/orderEntry";

function App() {
  return (
    <>
      <div className="min-h-screen bg-background">
        {/* <TradingHeader /> */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">
                Order Entry
              </h1>
              <p className="text-muted-foreground text-pretty">
                Place buy or sell orders for stocks and options with real-time
                validation and order preview.
              </p>
            </div>
            <OrderEntry />
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
