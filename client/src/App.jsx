import { useCallback, useEffect, useMemo, useState } from "react";
import { BriefcaseBusiness, Plus, Search, MapPin, CalendarDays, ExternalLink, Pencil, Trash2, X } from "lucide-react";
import { getApplications, addApplication, editApplication, removeApplication } from "./api.js";

const emptyForm = {
  company: "", role: "", location: "", jobType: "Full-time",
  status: "Applied", appliedDate: new Date().toISOString().slice(0, 10),
  jobUrl: "", notes: ""
};

function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadApplications = useCallback(async () => {
    try {
      setError("");
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (filter !== "All") params.set("status", filter);
      const result = await getApplications(`?${params.toString()}`);
      setApplications(result.data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [search, filter]);

  useEffect(() => { loadApplications(); }, [loadApplications]);

  const stats = useMemo(() => ({
    total: applications.length,
    applied: applications.filter(a => a.status === "Applied").length,
    interview: applications.filter(a => a.status === "Interview").length,
    offers: applications.filter(a => a.status === "Offer").length
  }), [applications]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({
      company: item.company, role: item.role, location: item.location || "",
      jobType: item.jobType, status: item.status,
      appliedDate: item.appliedDate ? new Date(item.appliedDate).toISOString().slice(0, 10) : "",
      jobUrl: item.jobUrl || "", notes: item.notes || ""
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError("");
      if (editingId) await editApplication(editingId, form);
      else await addApplication(form);
      setShowForm(false);
      setForm(emptyForm);
      await loadApplications();
    } catch (err) { setError(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job application?")) return;
    try {
      await removeApplication(id);
      await loadApplications();
    } catch (err) { setError(err.message); }
  };

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><BriefcaseBusiness size={20} /></span> TrackMyJobs</a>
        <span className="top-note">Your career, organized.</span>
      </header>

      <section className="intro">
        <div>
          <p className="eyebrow">JOB SEARCH WORKSPACE</p>
          <h1>Keep your job search <span>on track.</span></h1>
          <p className="subtitle">Manage applications, follow your progress, and stay ready for your next opportunity.</p>
        </div>
        <button className="primary-btn" onClick={openAdd}><Plus size={18} /> Add application</button>
      </section>

      {error && <div className="alert" role="alert">{error}</div>}

      <section className="stats">
        <Stat label="Total applications" value={stats.total} />
        <Stat label="Applied" value={stats.applied} />
        <Stat label="Interviews" value={stats.interview} />
        <Stat label="Offers" value={stats.offers} />
      </section>

      <section className="list-panel">
        <div className="list-heading">
          <div><h2>Your applications</h2><p>All your opportunities in one place.</p></div>
          <div className="searchbox"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company or role..." /></div>
        </div>
        <div className="filters">
          {["All", "Applied", "Interview", "Offer", "Rejected"].map(status =>
            <button key={status} className={filter === status ? "filter active" : "filter"} onClick={() => setFilter(status)}>{status}</button>
          )}
        </div>

        {loading ? <div className="empty">Loading applications...</div> :
          applications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><BriefcaseBusiness size={25} /></div>
              <h3>No applications found</h3>
              <p>Add your first job application to start tracking your progress.</p>
              <button className="primary-btn" onClick={openAdd}><Plus size={17} /> Add application</button>
            </div>
          ) : (
            <div className="application-list">
              {applications.map(item => (
                <article className="application-card" key={item._id}>
                  <div className="company-mark">{item.company.trim().charAt(0).toUpperCase()}</div>
                  <div className="application-info">
                    <div className="card-title"><h3>{item.role}</h3><span className={`status ${item.status.toLowerCase()}`}>{item.status}</span></div>
                    <p className="company-name">{item.company}</p>
                    <div className="meta">
                      {item.location && <span><MapPin size={14} />{item.location}</span>}
                      <span><CalendarDays size={14} />{new Date(item.appliedDate).toLocaleDateString()}</span>
                      <span>{item.jobType}</span>
                      {item.jobUrl && <a href={item.jobUrl} target="_blank" rel="noreferrer">Job post <ExternalLink size={13} /></a>}
                    </div>
                    {item.notes && <p className="notes">{item.notes}</p>}
                  </div>
                  <div className="card-actions">
                    <button aria-label="Edit application" onClick={() => openEdit(item)}><Pencil size={16} /></button>
                    <button aria-label="Delete application" onClick={() => handleDelete(item._id)}><Trash2 size={16} /></button>
                  </div>
                </article>
              ))}
            </div>
          )
        }
      </section>

      {showForm && (
        <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <form className="modal" onSubmit={handleSubmit}>
            <div className="modal-heading"><div><p className="eyebrow">APPLICATION DETAILS</p><h2>{editingId ? "Edit application" : "Add an application"}</h2></div><button type="button" className="close-btn" onClick={() => setShowForm(false)}><X /></button></div>
            <div className="form-grid">
              <Field label="Company *"><input name="company" value={form.company} onChange={updateField} required maxLength="80" placeholder="e.g. Frigga Cloud" /></Field>
              <Field label="Job role *"><input name="role" value={form.role} onChange={updateField} required maxLength="100" placeholder="e.g. Software Developer Intern" /></Field>
              <Field label="Location"><input name="location" value={form.location} onChange={updateField} placeholder="e.g. Hyderabad / Remote" /></Field>
              <Field label="Job type"><select name="jobType" value={form.jobType} onChange={updateField}><option>Full-time</option><option>Internship</option><option>Part-time</option><option>Contract</option></select></Field>
              <Field label="Status"><select name="status" value={form.status} onChange={updateField}><option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option></select></Field>
              <Field label="Applied date"><input type="date" name="appliedDate" value={form.appliedDate} onChange={updateField} /></Field>
              <Field label="Job posting URL"><input type="url" name="jobUrl" value={form.jobUrl} onChange={updateField} placeholder="https://..." /></Field>
              <Field label="Notes"><textarea name="notes" value={form.notes} onChange={updateField} maxLength="1000" rows="3" placeholder="Recruiter details, next steps..." /></Field>
            </div>
            <div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-btn" type="submit">{editingId ? "Save changes" : "Save application"}</button></div>
          </form>
        </div>
      )}
      <footer>TrackMyJobs · Built to make your job search simpler.</footer>
    </main>
  );
}

function Stat({ label, value }) {
  return <div className="stat-card"><p>{label}</p><strong>{value}</strong></div>;
}
function Field({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>;
}

export default App;
