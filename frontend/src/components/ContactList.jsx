import { useEffect, useState } from "react";

function ContactList() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await fetch("http://localhost:5000/api/contacts");
    const data = await res.json();
    setContacts(data.contacts || []);
  };

  useEffect(() => { fetchContacts(); }, []);

  const deleteContact = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    await fetch(`http://localhost:5000/api/contacts/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  return (
    <div className="card">
      <h2 className="card-title">Contacts List</h2>
      {contacts.length === 0 ? (
        <p className="text-center">No contacts found.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                {["Name", "Email", "Phone", "Message", "Action"].map(head => (
                  <th key={head}>{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contacts.map(c => (
                <tr key={c._id}>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.message}</td>
                  <td>
                    <button className="btn btn-danger" onClick={() => deleteContact(c._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ContactList;
