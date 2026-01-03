import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import { useState } from "react";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="app-container">
      <h1 className="app-title">Contact Management App</h1>
      <ContactForm onSuccess={() => setRefresh(!refresh)} />

      <ContactList key={refresh} />
    </div>
  );
}

export default App;
